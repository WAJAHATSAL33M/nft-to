import {randomBytes,randomUUID,scrypt,timingSafeEqual,createHash} from 'node:crypto';
import {promisify} from 'node:util';
import {connect} from './database.js';
const derive=promisify(scrypt);
const hash=v=>createHash('sha256').update(v).digest('hex');
export function accountsEnabled(){
 if(!['production','staging'].includes(process.env.APP_ENV||'production'))return false;
 try{return new URL(process.env.APP_URL).protocol==='https:'}catch{return false}
}
export const signupEnabled=()=>accountsEnabled()&&(process.env.NOVA_SIGNUP_CODE||'').length>=32;
const cookie={httpOnly:true,secure:true,sameSite:'strict',path:'/',maxAge:86400000};
const name='__Host-nova-account';
function token(req){return (req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(name+'='))?.slice(name.length+1)||''}
function wrap(fn){return (req,res,next)=>Promise.resolve(fn(req,res)).catch(next)}
export async function passwordHash(password,salt=randomBytes(16).toString('hex')){return salt+':'+(await derive(password,salt,64,{N:32768,r:8,p:1,maxmem:64*1024*1024})).toString('hex')}
async function check(password,stored){const salt=stored?.split(':')[0]||'00000000000000000000000000000000';const value=await passwordHash(password,salt);return !!stored&&value.length===stored.length&&timingSafeEqual(Buffer.from(value),Buffer.from(stored))}
const limits=new Map();
function limit(req,res,next){const now=Date.now();for(const [k,v] of limits)if(v.until<=now)limits.delete(k);const key=req.ip||'unknown';const v=limits.get(key)||{n:0,until:now+600000};if(v.n>=20||limits.size>=10000&&!limits.has(key))return res.status(429).json({error:'Too many attempts. Try again later.'});v.n++;limits.set(key,v);next()}
function guard(req,res,next){res.set('Cache-Control','no-store');if(!accountsEnabled())return res.status(503).json({error:'Account access is currently unavailable.'});if(req.method==='POST'){let origin;try{origin=new URL(process.env.APP_URL).origin}catch{return res.status(503).json({error:'Configure APP_URL first.'})}if(req.get('origin')!==origin)return res.status(403).json({error:'Invalid request origin.'})}next()}
function state(row){return {uid:row.id,profile:{name:row.username},emailVerified:false,walletBalance:0,records:[],points:0,totpEnabled:false}}
async function issue(res,row){const raw=randomBytes(32).toString('hex');await (await connect()).execute('INSERT INTO development_account_sessions(token,account_id,expires) VALUES(?,?,?)',[hash(raw),row.id,Date.now()+86400000]);res.cookie(name,raw,cookie);res.json({state:state(row)})}
export function installAccounts(app){
 app.use('/api/account',guard);
 app.post('/api/account/register',limit,wrap(async(req,res)=>{const {username,email,password,invite}=req.body||{};if(!signupEnabled())return res.status(503).json({error:'Registration is currently unavailable.'});if(typeof invite!=='string'||invite.length>256||!timingSafeEqual(Buffer.from(hash(invite),'hex'),Buffer.from(hash(process.env.NOVA_SIGNUP_CODE),'hex')))return res.status(403).json({error:'Invalid invitation code.'});if(typeof username!=='string'||!/^[a-zA-Z0-9_-]{3,32}$/.test(username)||typeof email!=='string'||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||typeof password!=='string'||password.length<12||password.length>128)return res.status(400).json({error:'Use a 3–32 character username, valid email and password of at least 12 characters.'});const id=randomUUID(),db=await connect();try{await db.execute("INSERT INTO accounts(id,username,email,password_hash,status) VALUES(?,?,?,?,'active')",[id,username,email.toLowerCase(),await passwordHash(password)])}catch(e){if(e.code==='ER_DUP_ENTRY')return res.status(409).json({error:'Unable to create account with these details.'});throw e}await issue(res,{id,username})}));
 app.post('/api/account/login',limit,wrap(async(req,res)=>{const {username,password}=req.body||{};if(typeof username!=='string'||username.length>254||typeof password!=='string'||password.length>128)return res.status(400).json({error:'Invalid credentials'});const [rows]=await (await connect()).execute("SELECT id,username,password_hash,status FROM accounts WHERE username=? LIMIT 1",[username]);const row=rows[0];if(!await check(password,row?.password_hash)||row?.status!=='active')return res.status(401).json({error:'Invalid credentials'});await issue(res,row)}));
 app.get('/api/account/state',wrap(async(req,res)=>{const raw=token(req);if(!/^[a-f0-9]{64}$/.test(raw))return res.status(401).json({error:'Sign in required'});const [rows]=await (await connect()).execute("SELECT a.id,a.username FROM development_account_sessions s JOIN accounts a ON a.id=s.account_id WHERE s.token=? AND s.expires>? AND a.status='active'",[hash(raw),Date.now()]);if(!rows.length)return res.status(401).json({error:'Sign in required'});res.json(state(rows[0]))}));
 app.post('/api/account/logout',wrap(async(req,res)=>{const raw=token(req);if(/^[a-f0-9]{64}$/.test(raw))await (await connect()).execute('DELETE FROM development_account_sessions WHERE token=?',[hash(raw)]);const {maxAge,...opts}=cookie;res.clearCookie(name,opts);res.json({ok:true})}));
}
