import {DatabaseSync} from 'node:sqlite';
import {mkdir,readdir,readFile,rename,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {parseHistory} from './history-store.mjs';
import {japanDay} from './ledger.mjs';
const digest=s=>createHash('sha256').update(s).digest('hex');
const schema=`CREATE TABLE IF NOT EXISTS events(id TEXT PRIMARY KEY, key TEXT NOT NULL, label TEXT NOT NULL, at TEXT NOT NULL, payload TEXT NOT NULL, changed INTEGER NOT NULL, daily INTEGER NOT NULL);CREATE INDEX IF NOT EXISTS event_key_time ON events(key,at);CREATE TABLE IF NOT EXISTS metadata(key TEXT PRIMARY KEY,value TEXT NOT NULL)`;
export class DailyHistory {
 constructor(legacy,{fault=()=>{}}={}){this.legacy=legacy;this.dir=path.join(path.dirname(legacy),'history-days');this.fault=fault;this.queue=Promise.resolve();this.closed=false;this.ranges=new Map();this.failures=0;this.metrics={transactions:0,events:0,logicalBytes:0,reads:0};}
 async days(){try{return(await readdir(this.dir)).filter(n=>/^\d{4}-\d{2}-\d{2}\.sqlite$/.test(n)).sort();}catch(e){if(e.code==='ENOENT')return[];throw e;}}
 async append(events,startedAt){if(this.closed)throw Error('History closed');if(this.failures>=3)throw Error('History saving paused; explicit retry required');
 const task=this.queue.then(async()=>{if(this.failures>=3)throw Error('History saving paused; explicit retry required');try{await this.write(events,startedAt);this.failures=0;}catch(e){this.failures++;throw e;}});this.queue=task.catch(()=>{});return task;}
 async write(events,startedAt){if(!events.length)return;await mkdir(this.dir,{recursive:true});const groups=Map.groupBy(events,e=>japanDay(new Date(e.point.at)));
 for(const [day,rows] of groups){const db=new DatabaseSync(path.join(this.dir,day+'.sqlite'));try{db.exec('PRAGMA journal_mode=WAL;PRAGMA synchronous=FULL;'+schema);const put=db.prepare('INSERT OR IGNORE INTO events VALUES(?,?,?,?,?,?,?)'),existing=db.prepare('SELECT key,label,at,payload,changed,daily FROM events WHERE id=?');
 for(let offset=0;offset<rows.length;offset+=500){db.exec('BEGIN IMMEDIATE');let count=0,bytes=0;try{for(const e of rows.slice(offset,offset+500)){const payload=JSON.stringify(e.point.amounts),entry=[e.key,e.label,e.point.at,payload,e.changed?1:0,e.daily===false?0:1],id=e.id||digest(JSON.stringify(entry));const r=put.run(id,...entry);if(r.changes){count++;bytes+=Buffer.byteLength(JSON.stringify([id,...entry]));}else{const old=existing.get(id);if(!old||JSON.stringify([old.key,old.label,old.at,old.payload,old.changed,old.daily])!==JSON.stringify(entry))throw Error('History event ID conflicts with stored contents');}}if(startedAt)db.prepare("INSERT OR IGNORE INTO metadata VALUES('startedAt',?)").run(startedAt);this.fault('beforeCommit');db.exec('COMMIT');this.metrics.transactions+=count?1:0;this.metrics.events+=count;if(count)this.ranges.clear();this.metrics.logicalBytes+=bytes;this.fault('afterCommit');}catch(e){if(db.isTransaction)db.exec('ROLLBACK');throw e;}}
 }finally{db.close();}}
 }
 // Share in-flight range reads, keeping cancellation independent for each browser.
 inflight=new Map();
 async read({from='',to='',latestOnly=false,patterns=null,signal,changesOnly=false}={}){
  signal?.throwIfAborted();
  const cacheKey=JSON.stringify([from,to,patterns,changesOnly]);
  const options={from,to,patterns,latestOnly,changesOnly,signal,cacheKey,revision:this.metrics.events};
  if(latestOnly||(!from&&!to))return this.readRange(options);
  const cached=this.ranges.get(cacheKey);
  if(cached&&cached.expires>Date.now())return cached.ledger;
  const id=options.revision+':'+cacheKey;
  let job=this.inflight.get(id);
  if(!job||job.controller.signal.aborted){
   if(this.inflight.size>=16)return this.readRange(options);
   const controller=new AbortController();
   job={controller,users:0,promise:this.readRange({...options,signal:controller.signal})};
   this.inflight.set(id,job);
  }
  job.users++;
  const release=()=>{
   if(--job.users===0){
    if(this.inflight.get(id)===job)this.inflight.delete(id);
    job.controller.abort();
   }
  };
  signal?.addEventListener('abort',release,{once:true});
  try{
   const ledger=await job.promise;
   signal?.throwIfAborted();
   return ledger;
  }finally{
   signal?.removeEventListener('abort',release);
   if(!signal?.aborted)release();
  }
 }
 async readRange({from,to,patterns,latestOnly,changesOnly,signal,cacheKey,revision}){
 const ledger={version:1,series:{}},files=await this.days();
 const yesterday=japanDay(new Date(Date.now()-86400000));
 const exact=patterns?.every(key=>!key.includes('*'));
 const filter=exact?'key IN (SELECT value FROM json_each(?))':patterns?.map(()=> 'key GLOB ?').join(' OR ');
 const conditions=[];
 if(filter)conditions.push('('+filter+')');
 if(changesOnly)conditions.push('changed=1');
 const where=conditions.length?' WHERE '+conditions.join(' AND '):'';
 const args=exact?[JSON.stringify(patterns)]:patterns||[];
 let bytes=0;
 for(const file of latestOnly?files.toReversed():files){
  const day=file.slice(0,10);
  if(!latestOnly&&((from&&day<from)||(to&&day>to)))continue;
  signal?.throwIfAborted();
  const db=new DatabaseSync(path.join(this.dir,file),{readOnly:true});
  try{
   const start=db.prepare("SELECT value FROM metadata WHERE key='startedAt'").get()?.value;
   if(start&&(!ledger.startedAt||start<ledger.startedAt))ledger.startedAt=start;
   let rows;
   if(latestOnly){
    // Older days only fill missing keys. Scan the covering index before loading payloads.
    const keys=[];
    for(const {key} of db.prepare('SELECT DISTINCT key FROM events').iterate()){
     if(day>=yesterday||!Object.hasOwn(ledger.series,key))keys.push(key);
    }
    rows=keys.length?db.prepare(`SELECT key,label,at,payload FROM events WHERE rowid IN (
     SELECT (SELECT rowid FROM events WHERE events.key=k.value ORDER BY at DESC,rowid DESC LIMIT 1)
     FROM json_each(?) AS k)`).iterate(JSON.stringify(keys)):[];
   }else{
    rows=db.prepare('SELECT key,label,at,payload,changed,daily FROM events'+where+' ORDER BY at,rowid').iterate(...args);
   }
   for(const r of rows){
    this.metrics.reads++;
    const point={at:r.at,amounts:JSON.parse(r.payload)};
    const series=ledger.series[r.key]??={label:r.label,days:{},changes:[]};
    if(latestOnly){
     if(!series.changes.length)series.changes.push(point);
     if(day>=yesterday)series.days[day]=point;
    }else{
     series.label=r.label;
     if(r.daily)series.days[day]=point;
     if(r.changed)series.changes.push(point);
     bytes+=Buffer.byteLength(r.payload)+Buffer.byteLength(r.key)+Buffer.byteLength(r.label)+160;
    }
   }
  }finally{db.close();}
  if(signal){await new Promise(resolve=>setImmediate(resolve));signal.throwIfAborted();}
 }
 if(from&&!latestOnly){const pending=new Set(Object.entries(ledger.series).filter(([,s])=>s.changes.length).map(([key])=>key));
 const found=new Set();
 for(const file of files.toReversed()){
  if(patterns&&!pending.size)break;
  if(file.slice(0,10)>=from)continue;
  if(signal){await new Promise(resolve=>setImmediate(resolve));signal.throwIfAborted();}
  const db=new DatabaseSync(path.join(this.dir,file),{readOnly:true});
  try{
   if(patterns){
    const prior=db.prepare(`SELECT key,at,payload FROM events WHERE rowid IN (
     SELECT (SELECT rowid FROM events WHERE events.key=k.value AND changed=1 ORDER BY at DESC,rowid DESC LIMIT 1)
     FROM json_each(?) AS k)`);
    for(const row of prior.iterate(JSON.stringify([...pending]))){
     this.metrics.reads++;
     bytes+=Buffer.byteLength(row.payload)+Buffer.byteLength(row.key)+160;
     ledger.series[row.key].changes.unshift({at:row.at,amounts:JSON.parse(row.payload)});
     pending.delete(row.key);
    }
   }
   else{
    for(const r of db.prepare('SELECT key,label,at,payload FROM (SELECT *,ROW_NUMBER() OVER(PARTITION BY key ORDER BY at DESC,rowid DESC) AS rank FROM events WHERE changed=1) WHERE rank=1').iterate()){
     const series=ledger.series[r.key]??={label:r.label,days:{},changes:[]};
     if(found.has(r.key))continue;
     found.add(r.key);this.metrics.reads++;bytes+=Buffer.byteLength(r.payload)+Buffer.byteLength(r.key)+Buffer.byteLength(r.label)+160;series.changes.unshift({at:r.at,amounts:JSON.parse(r.payload)});
    }
   }
  }finally{db.close();}
 }}
 if((from||to)&&!latestOnly){if(this.metrics.events===revision&&bytes<=8*1024*1024){this.ranges.set(cacheKey,{ledger,bytes,expires:Date.now()+120000});while(this.ranges.size>4||[...this.ranges.values()].reduce((n,x)=>n+x.bytes,0)>16*1024*1024)this.ranges.delete(this.ranges.keys().next().value);}}return ledger;}
 async load(options={}){
 // Migration is idempotent: immutable event hashes deduplicate committed chunks after interruption.
 // The legacy original and backup are never changed or deleted.
 const marker=path.join(this.dir,'migration.json');let done=false;try{done=JSON.parse(await readFile(marker,'utf8')).complete===true;}catch{}
 if(done)return this.read(options);
 let legacy;try{legacy=parseHistory(await readFile(this.legacy,'utf8'));}catch(e){try{legacy=parseHistory(await readFile(this.legacy+'.bak','utf8'));}catch(b){if(e.code!=='ENOENT'||b.code!=='ENOENT')throw Error('Legacy history invalid; originals preserved');}}
 if(legacy&&!done){let batch=[];for(const [key,s] of Object.entries(legacy.series)){for(const [ordinal,p] of s.changes.entries()){batch.push({id:digest(JSON.stringify([key,ordinal,p])),key,label:s.label,point:p,changed:true,daily:false});if(batch.length>=500){await this.append(batch,legacy.startedAt);batch=[];}}for(const point of Object.values(s.days)){batch.push({key,label:s.label,point,changed:false});if(batch.length>=500){await this.append(batch,legacy.startedAt);batch=[];}}}await this.append(batch,legacy.startedAt);
 // Every imported ID and full record is validated by write(), including existing rows.
 // Newer events are intentionally retained when a missing marker causes a replay.
 const {open}=await import('node:fs/promises');await mkdir(this.dir,{recursive:true});const handle=await open(marker+'.tmp','w');try{await handle.writeFile(JSON.stringify({complete:true,sourceHash:digest(JSON.stringify(legacy)),series:Object.keys(legacy.series).length}));await handle.sync();}finally{await handle.close();}await rename(marker+'.tmp',marker);
 }
 return this.read(options);
 }
 async flush(){await this.queue;}
 async close(){this.closed=true;await this.flush();}
 retry(){this.failures=0;}
}
