import {test,before,after} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {randomBytes} from 'node:crypto';
const port=32117, base='http://127.0.0.1:'+port;
let server;
const session=randomBytes(16).toString('hex');
async function api(path,body,token=session){const r=await fetch(base+'/api/'+path,{method:body===undefined?'GET':'POST',headers:{'Content-Type':'application/json','x-demo-session':token},...(body===undefined?{}:{body:JSON.stringify(body)})});return {status:r.status,data:await r.json()}}
before(async()=>{server=spawn(process.execPath,['server/index.js'],{env:{...process.env,PORT:String(port)},stdio:'ignore'});for(let i=0;i<60;i++){try{if((await api('health')).status===200)return}catch{}await new Promise(r=>setTimeout(r,100))}throw Error('Server failed to start')});
after(()=>{server?.kill()});
test('health, catalog, config and production operations disabled',async()=>{assert.equal((await api('health')).data.ok,true);assert.ok((await api('catalog')).data.items.length);assert.equal((await api('config')).data.ads.enabled,false);assert.equal((await api('session')).data.realMoneyEnabled,false);for(const op of ['deposit','withdraw','stake','reserve','subscribe','claim-reward','verify-ad','authenticate','change-password'])assert.equal((await api(op,{})).status,501)});
test('demo state, reservation validation, check-in deduplication and profile',async()=>{assert.equal((await api('demo/state')).data.points,0);assert.equal((await api('demo/state',undefined,'invalid')).status,400);assert.equal((await api('demo/reserve',{amount:49})).status,400);assert.equal((await api('demo/reserve',{amount:50})).status,200);assert.equal((await api('demo/check-in',{})).data.points,1);assert.equal((await api('demo/check-in',{})).status,409);assert.equal((await api('demo/profile',{name:''})).status,400);assert.equal((await api('demo/profile',{name:'Test user'})).data.profile.name,'Test user');assert.equal((await api('demo/state')).data.records.length,2);assert.equal((await api('demo/state',undefined,randomBytes(16).toString('hex'))).data.points,0)});
test('production build serves original logo',async()=>{const r=await fetch(base+'/novalove-logo.webp');assert.equal(r.status,200);assert.match(r.headers.get('content-type')||'',/image\/webp/);assert.ok((await r.arrayBuffer()).byteLength>1000)});
