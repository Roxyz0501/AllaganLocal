import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {DailyHistory} from '../daily-history.mjs';
import {recordMoney,scopedItems,itemMetricLedger,moneyView} from '../ledger.mjs';
import {historyOrigins} from '../history-origins.mjs';

test('a two-item transfer preserves family count and price and attributes both signed legs',async()=>{
 const dir=await mkdtemp(path.join(os.tmpdir(),'allagan-transfer-'));
 try{
  const store=new DailyHistory(path.join(dir,'legacy.json'));
  let ledger={version:1,series:{}};
  for(const [at,player,retainer] of [['2026-12-01T14:59:00Z',5,1],['2026-12-01T15:01:00Z',3,3]]){
   const locations=[{owner:'111',category:1,value:player},{owner:'333',category:4,value:retainer}].map(l=>({...l,price:10*l.value}));
   const snapshot={label:'素材',locations,value:player+retainer,price:60};
   const observations=[{key:'item-owner:111:5',...snapshot},{key:'item-owner:111:all',...snapshot},
    {key:'item-owner:222:5',label:'素材',value:4,price:40},...Array.from({length:100},(_,id)=>({key:'item:'+id,label:'other',value:1}))];
   const next=recordMoney(ledger,observations,new Date(at));ledger=next.ledger;await store.append(next.patches,ledger.startedAt);
  }
  const range={from:'2026-12-01',to:'2026-12-02',patterns:['item-owner:111:5']};
  const scoped=await store.read(range);
  assert.equal(store.metrics.reads,2);
  const view=(data,char,metric)=>moneyView(itemMetricLedger(scopedItems(data,char,new Set(),'item:5'),metric),'item:5',range.to,range.from,range.to);
  for(const [metric,expected] of [['count',6],['price',60]]){
   const row=view(scoped,'111',metric);assert.equal(row.value,expected);assert.equal(row.change,0);
   const detail=historyOrigins(row,scoped,[],new Set(),'item:5',metric,'111');
   assert.deepEqual(detail.days[0].origins.map(o=>[o.owner,o.quantityDelta]),[['111',-2],['333',2]]);
  }
  assert.equal((await store.read(range)),scoped);assert.equal(store.metrics.reads,2);
  const all=await store.read({...range,patterns:['item-owner:111:5','item-owner:222:5']});
  assert.equal(view(all,'','count').value,10);assert.equal(view(all,'','count').change,0);
  const before=store.metrics.reads;
  const origins=await store.read({from:range.to,to:range.to,patterns:['item-owner:*:[0-9]*'],changesOnly:true});
  assert.equal(store.metrics.reads-before,2,'only the changed item and its prior observation');
  const combined=moneyView(scopedItems(await store.read({...range,patterns:['item-owner:111:all']}),'111',new Set(),'all:items'),'all:items',range.to);
  assert.deepEqual(historyOrigins(combined,origins,[],new Set(),'all:items').days[0].origins.map(o=>o.quantityDelta),[-2,2]);
  const reads=store.metrics.reads,interrupt=new AbortController();
  const batch={from:range.to,to:range.to,patterns:['item-owner:111:5']};
  const cancelled=store.read({...batch,signal:interrupt.signal});
  const requests=Array.from({length:4},()=>store.read(batch));
  interrupt.abort();
  await assert.rejects(cancelled,{name:'AbortError'});
  const replies=await Promise.all(requests);
  assert.ok(replies.every(r=>r===replies[0]));
  assert.equal(store.metrics.reads-reads,2);
  assert.equal(store.inflight.size,0);
  const firstDay='2025-01-02',key='item-owner:111:9';
  await store.append([{key,label:'Earlier',point:{at:firstDay+'T00:00:00Z',amounts:{value:11}},changed:true}]);
  const latest=await store.read({latestOnly:true});
  assert.equal(latest.series[key].changes[0].amounts.value,11);
  assert.equal(latest.series['item-owner:111:5'].changes[0].amounts.locations[0].value,3);
  await store.close();
 } finally{await rm(dir,{recursive:true,force:true});}
});
test('global history keeps a same-day transfer timestamp even when all combined amounts are unchanged',()=>{
 const before='2026-12-05T01:00:00Z',after='2026-12-05T02:00:00Z';
 let ledger={version:1,series:{}};
 for(const [at,player,retainer] of [[before,4,1],[after,2,3]]){
  const locations=[{owner:'111',category:1,value:player},{owner:'333',category:4,value:retainer}];
  ledger=recordMoney(ledger,[{key:'item-owner:111:5',label:'Dye',value:5,locations}],new Date(at)).ledger;
 }
 const view=moneyView(scopedItems(ledger,'',new Set(),'item:5'),'item:5','2026-12-05');
 const row=historyOrigins(view,ledger,[],new Set(),'item:5','count').changes.find(p=>Date.parse(p.at)===Date.parse(after));
 assert.equal(row.delta,0);
 assert.deepEqual(row.origins.map(o=>o.quantityDelta),[-2,2]);
});
