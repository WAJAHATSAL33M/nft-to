import {installAccounts} from './accounts.js';
import {configured as totpConfigured,beginEnrollment,confirmEnrollment,verifyEnrollment} from './totp.js';
import {sessions,getSetting,saveSetting,ping} from './database.js';
import {earnPlans} from './earnPlans.js';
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
app.use('/api',(req,res,next)=>{if(req.path==='/health')return next();ensureReady().then(()=>next(),next)});
const cfg=Object.freeze({name:'NOVA LOVE NFT',mode:'demo',walletNetworks:['USDT-TRON','USDT-BEP-20'],reservation:{min:50,max:150},ads:{enabled:false,provider:null,placements:[],rewardedEnabled:false,frequencyCap:0,consentRequired:true}});
const catalog=[{id:'rwp-002216',name:'RWP_002216',price:31.38,symbol:'🏛️'},{id:'rwp-013991',name:'RWP_013991',price:144.76,symbol:'🪐'},{id:'rwp-025352',name:'RWP_025352',price:70.52,symbol:'🏺'},{id:'rwp-013496',name:'RWP_013496',price:59.34,symbol:'💎'}];
// Isolated, non-monetary sandbox sessions. Never use this store as a financial ledger.

const testEnabled=['staging','test'].includes(process.env.APP_ENV)&&process.env.ENABLE_TEST_ACCOUNTS==='true';
const testTTL=8*60*60*1000;
const requestedRoundSeconds=Number(process.env.TEST_ROUND_SECONDS||300);
const roundSeconds=Number.isInteger(requestedRoundSeconds)&&requestedRoundSeconds>=10&&requestedRoundSeconds<=86400?requestedRoundSeconds:300;
const marketFile=process.env.TEST_MARKET_CONFIG_FILE||resolve(process.cwd(),'test-market-config.json');
const defaultMarket={reservation:{enabled:true,min:50,max:150,rateMin:1.8,rateMax:1.95,roundSeconds,opensAt:'',closesAt:''},nfts:[{id:'test-001',name:'Becoming Study',image:'',description:'Illustrative collectible for staging',level:0,amount:50,rate:1.5,fee:1,durationHours:24,enabled:true}]};
let market=defaultMarket;
const num=(v,min,max)=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
const dateOK=v=>typeof v==='string'&&(v===''||Number.isFinite(Date.parse(v)));
function validMarket(x){const r=x?.reservation;return !!r&&typeof r.enabled==='boolean'&&Number.isInteger(r.min)&&Number.isInteger(r.max)&&r.min%10===0&&r.max%10===0&&num(r.min,10,1000)&&num(r.max,r.min,1000)&&num(r.rateMin,0,100)&&num(r.rateMax,r.rateMin,100)&&Number.isInteger(r.roundSeconds)&&num(r.roundSeconds,10,86400)&&dateOK(r.opensAt)&&dateOK(r.closesAt)&&(!r.opensAt||!r.closesAt||Date.parse(r.opensAt)<Date.parse(r.closesAt))&&Array.isArray(x.nfts)&&x.nfts.length<=30&&new Set(x.nfts.map(n=>n?.id)).size===x.nfts.length&&x.nfts.every(n=>n&&typeof n.id==='string'&&/^[a-zA-Z0-9_-]{1,40}$/.test(n.id)&&typeof n.name==='string'&&n.name.trim().length>0&&n.name.length<=80&&typeof n.description==='string'&&n.description.length<=300&&typeof n.image==='string'&&n.image.length<=500&&(n.image===''||/^https:\/\//.test(n.image))&&Number.isInteger(n.level)&&num(n.level,0,6)&&num(n.amount,1,1000)&&num(n.rate,0,100)&&num(n.fee,0,100)&&num(n.durationHours,1,8760)&&typeof n.enabled==='boolean')}
if(!validMarket(market))market=defaultMarket;
function reserveOpen(r){return r.enabled&&(!r.opensAt||Date.now()>=Date.parse(r.opensAt))&&(!r.closesAt||Date.now()<Date.parse(r.closesAt))}
app.post('/api/test/login',asyncRoute(async(req,res)=>{
 if(!testEnabled)return res.status(503).json({error:'Test accounts are not enabled on this server.'});
 if(req.body?.username!=='nova-test'||req.body?.password!=='NovaTest2026!')return res.status(401).json({error:'Incorrect test account credentials.'});
 await sessions.prune();
 if(await sessions.count()>=10000)return res.status(503).json({error:'Test capacity reached'});
 const token=randomBytes(32).toString('hex'),date=new Date().toISOString();
 const account={expiresAt:Date.now()+testTTL,points:0,lastCheckIn:null,walletBalance:150,novaBalance:0,records:[{text:'Trial fund — 150 test USDT',date,type:'Deposit',amount:150},{text:'Sample NFT order — Becoming_034232',date,type:'Buy'}],reservations:[],profile:{name:'Nova Test'}};
 await sessions.set(token,account);res.set('Cache-Control','no-store');res.json({token,state:account});
}));
function asyncRoute(fn){return (req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next)}
function sandboxRoute(fn){return asyncRoute(async(req,res)=>{
 const token=req.get('x-demo-session');res.set('Cache-Control','no-store');
 if(!testEnabled||!token||!/^[a-f0-9]{64}$/.test(token))return res.status(401).json({error:'Please log in to a test account.'});
 const result=await sessions.lock(token,async state=>{
  req.demo=state;req.testToken=token;
  const output={status:200,body:null,remove:false};
  const response={status(n){output.status=n;return response},json(body){output.body=body;return response}};
  await fn(req,response,output);if(output.body===req.demo){const {authenticator,...safe}=req.demo;output.body={...safe,totpEnabled:!!authenticator?.enabled}}return output;
 });
 if(!result)return res.status(401).json({error:'Please log in to a test account.'});
 res.status(result.status).json(result.body);
})}
app.post('/api/test/logout',sandboxRoute((req,res,out)=>{out.remove=true;res.json({ok:true})}));
app.get('/api/demo/state',sandboxRoute((req,res)=>res.json(req.demo)));
app.get('/api/demo/totp/status',sandboxRoute((req,res)=>res.json({configured:totpConfigured(),enabled:!!req.demo.authenticator?.enabled})));
app.post('/api/demo/totp/setup',sandboxRoute(async(req,res)=>{if(!totpConfigured())return res.status(503).json({error:'Configure TOTP_ENCRYPTION_KEY first.'});if(req.demo.authenticator?.enabled)return res.status(409).json({error:'Authenticator already bound'});if(req.demo.authenticator?.pending&&req.demo.authenticator.expires>Date.now())return res.status(409).json({error:'Setup already started. Wait for the ten-minute setup window to expire, or use Cancel setup.'});res.json(await beginEnrollment(req.demo))}));
app.post('/api/demo/totp/cancel',sandboxRoute((req,res)=>{if(!req.demo.authenticator?.enabled)delete req.demo.authenticator;res.json({ok:true})}));
app.post('/api/demo/totp/confirm',sandboxRoute((req,res)=>{if(!totpConfigured())return res.status(503).json({error:'Authenticator unavailable'});res.json({verified:confirmEnrollment(req.demo,req.body?.code)})}));
app.post('/api/demo/totp/verify',sandboxRoute((req,res)=>{if(!totpConfigured())return res.status(503).json({error:'Authenticator unavailable'});res.json({verified:verifyEnrollment(req.demo,req.body?.code)})}));
app.post('/api/demo/totp/disable',sandboxRoute((req,res)=>{if(!totpConfigured())return res.status(503).json({error:'Authenticator unavailable'});const verified=verifyEnrollment(req.demo,req.body?.code);if(verified)delete req.demo.authenticator;res.json({verified})}));
app.post('/api/demo/reset',sandboxRoute((req,res)=>{
 const date=new Date().toISOString();
 Object.assign(req.demo,{positions:[],nextRoundAt:null,points:0,lastCheckIn:null,walletBalance:150,novaBalance:0,records:[{text:'Trial fund — 150 test USDT',date,type:'Deposit',amount:150},{text:'Sample NFT order — Becoming_034232',date,type:'Buy'}],reservations:[],profile:{name:'Nova Test'}});
 res.json(req.demo);
}));
app.post('/api/demo/topup',sandboxRoute((req,res)=>{
 if(req.demo.walletBalance+100>1000||req.demo.records.length>=200)return res.status(400).json({error:'Test wallet limit reached; reset the test account to continue.'});
 req.demo.walletBalance+=100;req.demo.records.unshift({text:'Test top-up — 100 simulated USDT',date:new Date().toISOString(),type:'Deposit',amount:100});res.json(req.demo);
}));
app.post('/api/demo/check-in',sandboxRoute((req,res)=>{
 const day=new Date().toISOString().slice(0,10);
 if(req.demo.lastCheckIn===day)return res.status(409).json({error:'Already checked in today (UTC)'});
 req.demo.lastCheckIn=day;req.demo.points+=1;
 req.demo.records.unshift({text:'Daily check-in — 1 demo point',date:day,type:'Reward'});
 res.json(req.demo);
}));
app.post('/api/demo/reserve',sandboxRoute((req,res)=>{
 const amount=req.body.amount;
 if(!reserveOpen(market.reservation))return res.status(409).json({error:'Test reservations are closed'});
 if(!Number.isInteger(amount)||amount<market.reservation.min||amount>market.reservation.max||amount%10!==0)return res.status(400).json({error:'Choose a valid demo reservation amount'});
 if(req.demo.nextRoundAt>Date.now())return res.status(409).json({error:'Wait until the next test round.'});
 if(amount>req.demo.walletBalance)return res.status(400).json({error:'Insufficient test balance'});
 if(req.demo.reservations.length>=100)return res.status(429).json({error:'Demo reservation limit reached'});
 const date=new Date().toISOString().slice(0,10);
 req.demo.walletBalance-=amount;
 req.demo.nextRoundAt=Date.now()+market.reservation.roundSeconds*1000;
 const nft={id:randomUUID(),name:'RWP_'+randomBytes(3).toString('hex').toUpperCase(),image:'/market-art/2.webp?v=hd2',value:amount,status:'held'};
 req.demo.reservations.push({amount,date,status:'simulation',nextRoundAt:req.demo.nextRoundAt,nft});
 req.demo.records.unshift({text:'Reservation simulation — '+amount,date,type:'Reservation',nextRoundAt:req.demo.nextRoundAt,nft});
 res.json(req.demo);
}));
app.post('/api/demo/reservation-sell',sandboxRoute((req,res)=>{
 const item=req.demo.reservations.find(r=>r.nft?.id===req.body?.id);
 if(!item||item.nft.status!=='held')return res.status(409).json({error:'Test collectible is unavailable or already sold.'});
 if(req.demo.walletBalance+item.amount>1000)return res.status(400).json({error:'Test wallet limit reached.'});
 item.nft.status='sold';
 const record=req.demo.records.find(r=>r.type==='Reservation'&&r.nft?.id===item.nft.id);
 if(record)record.nft.status='sold';
 req.demo.walletBalance=Math.round((req.demo.walletBalance+item.amount)*100)/100;
 req.demo.records.unshift({type:'Test sale',text:'Simulated collectible returned — '+item.nft.name,date:new Date().toISOString(),amount:item.amount});
 res.json(req.demo);
}));
app.post('/api/demo/stake-preview',sandboxRoute((req,res)=>{
 const n=market.nfts.find(x=>x.id===req.body.id&&x.enabled);
 if(!n||n.level!==0)return res.status(400).json({error:'NFT unavailable for this test level'});
 if((req.demo.positions||[]).length>=30)return res.status(429).json({error:'Test position limit reached'});
 const fee=Math.round(n.amount*n.fee)/100,total=Math.round((n.amount+fee)*100)/100;
 if(total>req.demo.walletBalance)return res.status(400).json({error:'Insufficient simulated funds'});
 req.demo.walletBalance=Math.round((req.demo.walletBalance-total)*100)/100;
 const date=new Date().toISOString();
 const position={id:randomUUID(),name:n.name,amount:n.amount,fee,rate:n.rate,endsAt:new Date(Date.now()+n.durationHours*3600000).toISOString(),status:'Simulation'};
 (req.demo.positions??=[]).push(position);req.demo.records.unshift({type:'Stake',text:'Test stake — '+n.name,date,position});res.json(req.demo);
}));
app.post('/api/demo/subscribe-preview',sandboxRoute((req,res)=>{
 const p=earnPlans.find(x=>x.id===req.body.id);
 if(!p)return res.status(400).json({error:'Unknown test plan'});
 if(req.demo.records.filter(r=>r.type==='Subscription').length>=20)return res.status(429).json({error:'Test subscription limit reached'});
 if(req.demo.walletBalance<p.amount)return res.status(400).json({error:'Insufficient simulated balance'});
 const date=new Date().toISOString(),subscription={id:randomUUID(),name:p.name,family:p.family,amount:p.amount,date,endsAt:new Date(Date.now()+p.days*86400000).toISOString(),schedule:p.schedule,status:'Simulation'};
 req.demo.walletBalance=Math.round((req.demo.walletBalance-p.amount)*100)/100;
 req.demo.records.unshift({type:'Subscription',text:'Test subscription — '+p.name,date,subscription});
 res.json(req.demo);
}));
app.post('/api/demo/profile',sandboxRoute((req,res)=>{
 const name=typeof req.body.name==='string'?req.body.name.trim():'';
 if(!name||name.length>60)return res.status(400).json({error:'Enter a display name of 1–60 characters'});
 req.demo.profile={name};res.json(req.demo);
}));
app.get('/api/health',asyncRoute(async(_req,res)=>{res.set('Cache-Control','no-store');try{await ensureReady();await ping();res.json({ok:true,database:'mysql',mode:process.env.APP_ENV||'production'})}catch(e){console.error('Database initialization:',e.code||e.name, e.message?.startsWith('Missing DB_')?e.message:'');res.status(503).json({ok:false,database:'unavailable',mode:process.env.APP_ENV||'production'})}}));
const popupFile=process.env.POPUP_CONFIG_FILE||resolve(process.cwd(),'popup-config.json');
const defaultPopup={enabled:true,placement:'Stake',id:'member-reference-v2',title:'Glory Member Program',lines:['Pay 35 USDT','Days 1–30: reward 1 USDT','Consecutive trading: reward 2 USDT from day 21','Invite subordinates: reward 15 USDT'],closeText:'Close',ctaText:'Go Participate',cta:'Reserve',frequency:'session'};
let popupConfig=defaultPopup;
function validatePopup(x){return x&&typeof x.enabled==='boolean'&&['Home','Earn','Stake','Assets','My'].includes(x.placement)&&typeof x.title==='string'&&x.title.trim().length>0&&x.title.length<=100&&Array.isArray(x.lines)&&x.lines.length<=8&&x.lines.every(v=>typeof v==='string'&&v.length<=180)&&typeof x.ctaText==='string'&&x.ctaText.length>0&&x.ctaText.length<=35&&typeof x.closeText==='string'&&x.closeText.length>0&&x.closeText.length<=35&&['Home','Earn','Stake','Assets','My','Reserve',"Today's",'Collection'].includes(x.cta)&&['session','visit'].includes(x.frequency)}
if(!validatePopup(popupConfig))popupConfig=defaultPopup;
let ready=false, loading;
async function ensureReady(){if(ready)return;if(!loading)loading=(async()=>{await ping();const m=await getSetting('market',defaultMarket),p=await getSetting('popup',defaultPopup);market=validMarket(m)?m:defaultMarket;popupConfig=validatePopup(p)?p:defaultPopup;ready=true})().finally(()=>{loading=null});return loading;}

function popupAdmin(req,res,next){const expected=process.env.POPUP_ADMIN_TOKEN;if(!expected||expected.length<24)return res.status(503).json({error:'Configure POPUP_ADMIN_TOKEN on the server (minimum 24 characters).'});const actual=req.get('authorization')||'';const a=Buffer.from(actual),b=Buffer.from('Bearer '+expected);if(a.length!==b.length||!timingSafeEqual(a,b))return res.status(401).json({error:'Invalid admin token'});next()}
app.get('/api/admin/popup',popupAdmin,(_req,res)=>{res.set('Cache-Control','no-store');res.json(popupConfig)});
app.put('/api/admin/popup',popupAdmin,asyncRoute(async(req,res)=>{const x=req.body;if(!validatePopup(x))return res.status(400).json({error:'Invalid popup configuration'});const next={enabled:x.enabled,placement:x.placement,title:x.title.trim(),lines:x.lines,closeText:x.closeText,ctaText:x.ctaText,cta:x.cta,frequency:x.frequency,id:randomUUID()};try{await saveSetting('popup',next);popupConfig=next;res.json(next)}catch{return res.status(500).json({error:'Unable to persist popup configuration'})}}));
app.get('/api/admin/test-market',popupAdmin,(_req,res)=>{if(!testEnabled)return res.status(503).json({error:'Test accounts disabled'});res.set('Cache-Control','no-store');res.json(market)});
app.put('/api/admin/test-market',popupAdmin,asyncRoute(async(req,res)=>{if(!testEnabled)return res.status(503).json({error:'Test accounts disabled'});if(!validMarket(req.body))return res.status(400).json({error:'Invalid staging market settings'});const {reservation,nfts}=req.body;const next={reservation,nfts};try{await saveSetting('market',next);market=next;res.json(next)}catch{res.status(500).json({error:'Unable to persist settings'})}}));
app.get('/api/config',(_req,res)=>{res.set('Cache-Control','no-store');res.json({...cfg,reservation:testEnabled?market.reservation:cfg.reservation,testNFTs:testEnabled?market.nfts.filter(n=>n.enabled):[],stakePopup:testEnabled?popupConfig:{enabled:false},developmentSignupEnabled:process.env.APP_ENV==='staging'&&process.env.ALLOW_UNVERIFIED_SIGNUP==='true',testAccountsEnabled:testEnabled,earnPlans:testEnabled?earnPlans:[]})});
app.get('/api/catalog',(_req,res)=>res.json({items:testEnabled?catalog:[],source:testEnabled?'illustrative demo data':'unconfigured'}));
installAccounts(app);
app.get('/api/session',(_req,res)=>res.json({authenticated:false,displayName:'Nova Guest',walletBalance:null,currency:'USDT',realMoneyEnabled:false}));
app.post('/api/:operation', (req,res)=>{const operations=['deposit','withdraw','stake','reserve','subscribe','claim-reward','verify-ad','authenticate','change-password'];if(!operations.includes(req.params.operation))return res.status(404).json({error:'Unknown API operation'});return res.status(501).json({ok:false,error:'Demo only. A verified production integration is required before this operation is available.',operation:req.params.operation});});
const base=dirname(fileURLToPath(import.meta.url));const dist=resolve(base,'../dist');if(existsSync(dist)){app.use(express.static(dist));app.get(/^(?!\/api\/).*/,(_req,res)=>res.sendFile(resolve(dist,'index.html')))}
app.use((err,req,res,next)=>{if(res.headersSent)return next(err);console.error('API error',err.code||err.name);res.status(err.status===400?400:503).json({error:err.status===400?'Invalid request':'Service temporarily unavailable'})});
const port=Number(process.env.PORT||3001);app.listen(port,'0.0.0.0',()=>console.log('Nova Love API listening on '+port));
ensureReady().catch(e=>console.error('Database initialization:',e.code||e.name,e.message?.startsWith('Missing DB_')?e.message:''));
