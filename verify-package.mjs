import {readdir,mkdtemp,readFile,writeFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {spawn} from 'node:child_process';
import {createServer} from 'node:net';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const stages=(await readdir(path.join(root,'artifacts'))).filter(x=>/^package-\d{8}-\d{6}$/.test(x)).sort();
const stage=path.join(root,'artifacts',stages.at(-1));
const data=await mkdtemp(path.join(root,'artifacts','package-test-'));
const probe=createServer();await new Promise(r=>probe.listen(0,'127.0.0.1',r));const port=probe.address().port;await new Promise(r=>probe.close(r));
const child=spawn(path.join(stage,'runtime','node.exe'),[path.join(stage,'web','server-runner.mjs')],{cwd:path.join(stage,'web'),windowsHide:true,env:{...process.env,PORT:String(port),ALLAGAN_DATA_DIR:data,ALLAGAN_CATALOG_DIR:data,ALLAGAN_SOURCE:path.join(data,'missing.csv'),ALLAGAN_SALES_SOURCE:path.join(data,'missing-sales.csv')}});
let output='';child.stdout.on('data',s=>output+=s);child.stderr.on('data',s=>output+=s);
try{
 const base=`http://127.0.0.1:${port}`;let ready=false;
 for(let i=0;i<50;i++){try{ready=(await fetch(base+'/api/health')).ok;if(ready)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 assert(ready,output);assert.equal((await (await fetch(base+'/api/health')).json()).app,'allagan-local');
 assert((await (await fetch(base+'/')).text()).includes('/i18n.js'));
 // Every shipped browser module must be served with JavaScript MIME, including imported modules.
 for(const file of await readdir(path.join(stage,'web','public'))){
  if(!file.endsWith('.js'))continue;
  const response=await fetch(base+'/'+file);
  assert.equal(response.status,200,'Browser module unavailable: '+file);
  assert.match(response.headers.get('content-type'),/javascript/,'Invalid module MIME: '+file);
 }

 assert((await fetch(base+'/language-policy.js')).ok);
 assert.deepEqual(await (await fetch(base+'/api/ui-language')).json(),{});
 await writeFile(path.join(data,'ui-language.json'),JSON.stringify({language:'ko',revision:'test'}));
 assert.deepEqual(await (await fetch(base+'/api/ui-language')).json(),{language:'ko',revision:'test'});
 assert.equal(await (await fetch(base+'/api/item-link/999999999',{headers:{Cookie:'allaganLanguage=fr'}})).text(),'Objet introuvable.');
 for(const region of ['jp','kr','sc','tc']){const r=await fetch(base+'/fonts/'+region+'.otf');assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),'font/otf');assert((await r.arrayBuffer()).byteLength>100000);}
 assert((await readFile(path.join(stage,'fonts','OFL.txt'),'utf8')).includes('SIL OPEN FONT LICENSE'));
 assert((await readFile(path.join(stage,'fonts','NOTICE.txt'),'utf8')).includes('Adobe'));
 assert.equal((await fetch(base+'/migration-settings.js')).status,200);
 await writeFile(path.join(data,'browser-settings.json'),JSON.stringify({'allagan.characterTags':'{"test":["main"]}','allagan.theme':'dark','unrelated':'ignore'}));
 const seedResponse=await fetch(base+'/migration-settings.js');assert.equal(seedResponse.headers.get('cross-origin-resource-policy'),'same-origin');
 const local=new Map([['allagan.theme','white']]);runInNewContext(await seedResponse.text(),{localStorage:{getItem:k=>local.has(k)?local.get(k):null,setItem:(k,v)=>local.set(k,v)}});
 assert.equal(local.get('allagan.characterTags'),'{"test":["main"]}');assert.equal(local.get('allagan.theme'),'white');assert.equal(local.has('unrelated'),false);
 assert.equal((await fetch(base+'/migration-settings.js',{headers:{'sec-fetch-site':'cross-site'}})).status,403);
 let keys;
 for(const code of ['ja','en','de','fr','ko','zh-Hans','zh-Hant']){const response=await fetch(base+'/locales/'+code+'.json');assert(response.ok);const dictionary=await response.json();const current=Object.keys(dictionary).sort();if(keys)assert.deepEqual(current,keys);keys=current;assert(Object.values(dictionary).every(s=>typeof s==='string'&&s.length));}
 const bootstrap=await (await fetch(base+'/api/bootstrap')).json();assert.equal(bootstrap.state.source,path.join(data,'missing.csv'));assert.equal(bootstrap.state.favorites.length,0);
 const manifest=JSON.parse(await readFile(path.join(stage,'AllaganLocalPlugin.json'),'utf8'));assert.equal(manifest.Author,'Roxyz0501');assert.equal(manifest.AssemblyVersion,'1.3.0.13');assert(manifest.RepoUrl&&manifest.IconUrl);
 const source=JSON.parse(await readFile(path.join(root,'AllaganLocalPlugin.json'),'utf8'));
 for(const key of ['InternalName','AssemblyVersion','Punchline','Description','RepoUrl','IconUrl'])
  assert.equal(manifest[key],source[key],'Packaged manifest differs: '+key);
 assert(!(await readdir(path.join(stage,'web'))).includes('data'));
 console.log(`PASS: packaged server, seven dictionaries (${keys.length} terms), isolated fresh data, manifest URLs, no bundled user data`);
}finally{child.kill();}
