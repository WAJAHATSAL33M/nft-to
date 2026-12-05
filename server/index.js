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
app.get('/api/health',(_req,res)=>res.json({ok:true,mode:'demo'}));
app.get('/api/config',(_req,res)=>res.json(cfg));
app.get('/api/catalog',(_req,res)=>res.json({items:catalog,source:'illustrative demo data'}));
app.get('/api/session',(_req,res)=>res.json({authenticated:false,displayName:'Nova Guest',walletBalance:null,currency:'USDT',realMoneyEnabled:false}));
app.post('/api/:operation', (req,res)=>{const operations=['deposit','withdraw','stake','reserve','subscribe','claim-reward','verify-ad','authenticate','change-password'];if(!operations.includes(req.params.operation))return res.status(404).json({error:'Unknown API operation'});return res.status(501).json({ok:false,error:'Demo only. A verified production integration is required before this operation is available.',operation:req.params.operation});});
const base=dirname(fileURLToPath(import.meta.url));const dist=resolve(base,'../dist');if(existsSync(dist)){app.use(express.static(dist));app.get(/^(?!\/api\/).*/,(_req,res)=>res.sendFile(resolve(dist,'index.html')))}
const port=Number(process.env.PORT||3001);app.listen(port,()=>console.log('Nova Love API listening on '+port));
