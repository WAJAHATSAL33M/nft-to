import {timingSafeEqual,randomUUID,randomBytes} from 'node:crypto';
import {readFileSync,writeFileSync,renameSync} from 'node:fs';
import express from 'express';
import cors from 'cors';
import {fileURLToPath} from 'node:url';
import {dirname,resolve} from 'node:path';
import {existsSync} from 'node:fs';
const app=express();
app.disable('x-powered-by');
app.use(cors({origin:process.env.CORS_ORIGIN?.split(',')||false}));
app.use(express.json({limit:'16kb'}));
const cfg=Object.freeze({name:'NOVA LOVE NFT',mode:'demo',walletNetworks:['USDT-TRON','USDT-BEP-20'],reservation:{min:50,max:150},ads:{enabled:false,provider:null,placements:[],rewardedEnabled:false,frequencyCap:0,consentRequired:true}});
const catalog=[{id:'rwp-002216',name:'RWP_002216',price:31.38,symbol:'🏛️'},{id:'rwp-013991',name:'RWP_013991',price:144.76,symbol:'🪐'},{id:'rwp-025352',name:'RWP_025352',price:70.52,symbol:'🏺'},{id:'rwp-013496',name:'RWP_013496',price:59.34,symbol:'💎'}];
// Isolated, non-monetary sandbox sessions. Never use this store as a financial ledger.
const sessions=new Map();
const testEnabled=process.env.ENABLE_TEST_ACCOUNTS==='true';
const testTTL=8*60*60*1000;
const requestedRoundSeconds=Number(process.env.TEST_ROUND_SECONDS||300);
const roundSeconds=Number.isInteger(requestedRoundSeconds)&&requestedRoundSeconds>=10&&requestedRoundSeconds<=86400?requestedRoundSeconds:300;
app.post('/api/test/login',(req,res)=>{
 if(!testEnabled)return res.status(503).json({error:'Test accounts are not enabled on this server.'});
 if(req.body?.username!=='nova-test'||req.body?.password!=='NovaTest2026!')return res.status(401).json({error:'Incorrect test account credentials.'});
 for(const [key,s] of sessions)if(s.expiresAt<=Date.now())sessions.delete(key);
 if(sessions.size>=10000)return res.status(503).json({error:'Test capacity reached'});
 const token=randomBytes(32).toString('hex'),date=new Date().toISOString();
 const account={expiresAt:Date.now()+testTTL,points:0,lastCheckIn:null,walletBalance:150,novaBalance:0,records:[{text:'Trial fund — 150 test USDT',date,type:'Deposit',amount:150},{text:'Sample NFT order — Becoming_034232',date,type:'Buy'}],reservations:[],profile:{name:'Nova Test'}};
 sessions.set(token,account);res.set('Cache-Control','no-store');res.json({token,state:account});
});
function sandbox(req,res,next){
 const token=req.get('x-demo-session'),account=token&&sessions.get(token);
 if(!testEnabled||!account||account.expiresAt<=Date.now()){if(account)sessions.delete(token);return res.status(401).json({error:'Please log in to a test account.'})}
 res.set('Cache-Control','no-store');req.demo=account;req.testToken=token;next();
}
app.post('/api/test/logout',sandbox,(req,res)=>{sessions.delete(req.testToken);res.json({ok:true})});
app.get('/api/demo/state',sandbox,(req,res)=>res.json(req.demo));
app.post('/api/demo/reset',sandbox,(req,res)=>{
 const date=new Date().toISOString();
 Object.assign(req.demo,{nextRoundAt:null,points:0,lastCheckIn:null,walletBalance:150,novaBalance:0,records:[{text:'Trial fund — 150 test USDT',date,type:'Deposit',amount:150},{text:'Sample NFT order — Becoming_034232',date,type:'Buy'}],reservations:[],profile:{name:'Nova Test'}});
 res.json(req.demo);
});
app.post('/api/demo/topup',sandbox,(req,res)=>{
 if(req.demo.walletBalance+100>1000||req.demo.records.length>=200)return res.status(400).json({error:'Test wallet limit reached; reset the test account to continue.'});
 req.demo.walletBalance+=100;req.demo.records.unshift({text:'Test top-up — 100 simulated USDT',date:new Date().toISOString(),type:'Deposit',amount:100});res.json(req.demo);
});
app.post('/api/demo/check-in',sandbox,(req,res)=>{
 const day=new Date().toISOString().slice(0,10);
 if(req.demo.lastCheckIn===day)return res.status(409).json({error:'Already checked in today (UTC)'});
 req.demo.lastCheckIn=day;req.demo.points+=1;
 req.demo.records.unshift({text:'Daily check-in — 1 demo point',date:day,type:'Reward'});
 res.json(req.demo);
});
app.post('/api/demo/reserve',sandbox,(req,res)=>{
 const amount=req.body.amount;
 if(!Number.isInteger(amount)||amount<cfg.reservation.min||amount>cfg.reservation.max||amount%10!==0)return res.status(400).json({error:'Choose a valid demo reservation amount'});
 if(req.demo.nextRoundAt>Date.now())return res.status(409).json({error:'Wait until the next test round.'});
 if(amount>req.demo.walletBalance)return res.status(400).json({error:'Insufficient test balance'});
 if(req.demo.reservations.length>=100)return res.status(429).json({error:'Demo reservation limit reached'});
 const date=new Date().toISOString().slice(0,10);
 req.demo.walletBalance-=amount;
 req.demo.nextRoundAt=Date.now()+roundSeconds*1000;
 req.demo.reservations.push({amount,date,status:'simulation',nextRoundAt:req.demo.nextRoundAt});
 req.demo.records.unshift({text:'Reservation simulation — '+amount,date,type:'Reservation',nextRoundAt:req.demo.nextRoundAt});
 res.json(req.demo);
});
app.post('/api/demo/profile',sandbox,(req,res)=>{
 const name=typeof req.body.name==='string'?req.body.name.trim():'';
 if(!name||name.length>60)return res.status(400).json({error:'Enter a display name of 1–60 characters'});
 req.demo.profile={name};res.json(req.demo);
});
app.get('/api/health',(_req,res)=>res.json({ok:true,mode:'demo'}));
const popupFile=process.env.POPUP_CONFIG_FILE||resolve(process.cwd(),'popup-config.json');
const defaultPopup={enabled:true,placement:'Stake',id:'member-reference-v2',title:'Glory Member Program',lines:['Pay 35 USDT','Days 1–30: reward 1 USDT','Consecutive trading: reward 2 USDT from day 21','Invite subordinates: reward 15 USDT'],closeText:'Close',ctaText:'Go Participate',cta:'Reserve',frequency:'session'};
let popupConfig=defaultPopup;
function validatePopup(x){return x&&typeof x.enabled==='boolean'&&['Home','Earn','Stake','Assets','My'].includes(x.placement)&&typeof x.title==='string'&&x.title.trim().length>0&&x.title.length<=100&&Array.isArray(x.lines)&&x.lines.length<=8&&x.lines.every(v=>typeof v==='string'&&v.length<=180)&&typeof x.ctaText==='string'&&x.ctaText.length>0&&x.ctaText.length<=35&&typeof x.closeText==='string'&&x.closeText.length>0&&x.closeText.length<=35&&['Home','Earn','Stake','Assets','My','Reserve',"Today's",'Collection'].includes(x.cta)&&['session','visit'].includes(x.frequency)}
try{const saved=JSON.parse(readFileSync(popupFile,'utf8'));if(validatePopup(saved))popupConfig=saved}catch{}
function popupAdmin(req,res,next){const expected=process.env.POPUP_ADMIN_TOKEN;if(!expected||expected.length<24)return res.status(503).json({error:'Configure POPUP_ADMIN_TOKEN on the server (minimum 24 characters).'});const actual=req.get('authorization')||'';const a=Buffer.from(actual),b=Buffer.from('Bearer '+expected);if(a.length!==b.length||!timingSafeEqual(a,b))return res.status(401).json({error:'Invalid admin token'});next()}
app.get('/api/admin/popup',popupAdmin,(_req,res)=>{res.set('Cache-Control','no-store');res.json(popupConfig)});
app.put('/api/admin/popup',popupAdmin,(req,res)=>{const x=req.body;if(!validatePopup(x))return res.status(400).json({error:'Invalid popup configuration'});const next={enabled:x.enabled,placement:x.placement,title:x.title.trim(),lines:x.lines,closeText:x.closeText,ctaText:x.ctaText,cta:x.cta,frequency:x.frequency,id:randomUUID()};try{writeFileSync(popupFile+'.tmp',JSON.stringify(next,null,2),{mode:0o600});renameSync(popupFile+'.tmp',popupFile);popupConfig=next;res.json(next)}catch{return res.status(500).json({error:'Unable to persist popup configuration'})}});
app.get('/api/config',(_req,res)=>{res.set('Cache-Control','no-store');res.json({...cfg,stakePopup:popupConfig,testAccountsEnabled:testEnabled})});
app.get('/api/catalog',(_req,res)=>res.json({items:catalog,source:'illustrative demo data'}));
app.get('/api/session',(_req,res)=>res.json({authenticated:false,displayName:'Nova Guest',walletBalance:null,currency:'USDT',realMoneyEnabled:false}));
app.post('/api/:operation', (req,res)=>{const operations=['deposit','withdraw','stake','reserve','subscribe','claim-reward','verify-ad','authenticate','change-password'];if(!operations.includes(req.params.operation))return res.status(404).json({error:'Unknown API operation'});return res.status(501).json({ok:false,error:'Demo only. A verified production integration is required before this operation is available.',operation:req.params.operation});});
const base=dirname(fileURLToPath(import.meta.url));const dist=resolve(base,'../dist');if(existsSync(dist)){app.use(express.static(dist));app.get(/^(?!\/api\/).*/,(_req,res)=>res.sendFile(resolve(dist,'index.html')))}
const port=Number(process.env.PORT||3001);app.listen(port,()=>console.log('Nova Love API listening on '+port));
