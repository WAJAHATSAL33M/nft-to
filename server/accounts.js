import {ownerActivationDigest,ownerReferralDigest,ownerUsername} from './owner-release.js';
import {verificationEnabled,normalizeEmail,sendVerificationCode,checkVerificationCode} from './account-verification.js';
import {randomBytes,randomUUID,scrypt,timingSafeEqual,createHash} from 'node:crypto';
import {promisify} from 'node:util';
import {connect,getSetting} from './database.js';
const derive=promisify(scrypt);
const hash=v=>createHash('sha256').update(v).digest('hex');
const primaryOrigin='https://adbfuture.xyz';
const appOrigin=()=>new URL(process.env.APP_URL||primaryOrigin).origin;
export function accountsEnabled(){
 if(!['production','staging'].includes(process.env.APP_ENV||'production'))return false;
 try{return new URL(appOrigin()).protocol==='https:'}catch{return false}
}
export const signupEnabled=()=>accountsEnabled();
const cookie={httpOnly:true,secure:true,sameSite:'strict',path:'/',maxAge:86400000};
const name='__Host-nova-account';
function token(req){return (req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(name+'='))?.slice(name.length+1)||''}
function wrap(fn){return (req,res,next)=>Promise.resolve(fn(req,res)).catch(next)}
export async function passwordHash(password,salt=randomBytes(16).toString('hex')){return salt+':'+(await derive(password,salt,64,{N:32768,r:8,p:1,maxmem:64*1024*1024})).toString('hex')}
async function check(password,stored){const salt=stored?.split(':')[0]||'00000000000000000000000000000000';const value=await passwordHash(password,salt);return !!stored&&value.length===stored.length&&timingSafeEqual(Buffer.from(value),Buffer.from(stored))}
function matchesDigest(code,expected) {
 return typeof code==='string'&&code.length<=256&&typeof expected==='string'&&/^[a-f0-9]{64}$/.test(expected)
  &&timingSafeEqual(Buffer.from(hash(code),'hex'),Buffer.from(expected,'hex'));
}
async function validReferral(invite){
 const previous=process.env.NOVA_SIGNUP_CODE||'';
 if(previous.length>=32&&matchesDigest(invite,hash(previous)))return true;
 return matchesDigest(invite,await getSetting('account.signupReferralDigest',null));
}
const limits=new Map();
function limit(req,res,next){const now=Date.now();for(const [k,v] of limits)if(v.until<=now)limits.delete(k);const key=req.ip||'unknown';const v=limits.get(key)||{n:0,until:now+600000};if(v.n>=20||limits.size>=10000&&!limits.has(key))return res.status(429).json({error:'Too many attempts. Try again later.'});v.n++;limits.set(key,v);next()}
function guard(req,res,next){res.set('Cache-Control','no-store');if(!accountsEnabled())return res.status(503).json({error:'Account access is currently unavailable.'});if(req.method==='POST'){let origin;try{origin=appOrigin()}catch{return res.status(503).json({error:'Configure APP_URL first.'})}if(req.get('origin')!==origin)return res.status(403).json({error:'Invalid request origin.'})}next()}
function state(row){return {uid:row.id,profile:{name:row.username},emailVerified:!!row.email_verified_at,walletBalance:0,records:[],points:0,totpEnabled:false}}
async function issue(res,row){const raw=randomBytes(32).toString('hex');await (await connect()).execute('INSERT INTO development_account_sessions(token,account_id,expires) VALUES(?,?,?)',[hash(raw),row.id,Date.now()+86400000]);res.cookie(name,raw,cookie);res.json({state:state(row)})}
export function installAccounts(app){
 app.use('/api/account',guard);
 app.post('/api/account/owner-setup',limit,wrap(async(req,res)=>{
  if(req.get('origin')!==primaryOrigin)return res.status(403).json({error:'Owner activation is available only on the main website.'});
  const {activationCode,email:rawEmail,password}=req.body||{};
  if(!matchesDigest(activationCode,ownerActivationDigest))return res.status(403).json({error:'Invalid activation code.'});
  const email=normalizeEmail(rawEmail);
  if(!email||typeof password!=='string'||password.length<12||password.length>128)
   return res.status(400).json({error:'Enter a valid email and a password of at least 12 characters.'});
  const id=randomUUID();
  const passwordValue=await passwordHash(password);
  const connection=await (await connect()).getConnection();
  try{
   await connection.beginTransaction();
   const [claim]=await connection.execute('INSERT IGNORE INTO settings(name,value) VALUES(?,?)',
    ['account.ownerActivated',JSON.stringify(id)]);
   if(!claim.affectedRows){
    await connection.rollback();
    return res.status(409).json({error:'Owner activation was already completed. Sign in to continue.'});
   }
   await connection.execute("INSERT INTO accounts(id,username,email,password_hash,status) VALUES(?,?,?,?,'active')",
    [id,ownerUsername,email,passwordValue]);
   await connection.execute('INSERT IGNORE INTO settings(name,value) VALUES(?,?)',
    ['account.signupReferralDigest',JSON.stringify(ownerReferralDigest)]);
   await connection.commit();
  }catch(error){
   await connection.rollback();
   if(error.code==='ER_DUP_ENTRY')return res.status(409).json({error:'The owner username or this email already exists.'});
   throw error;
  }finally{connection.release()}
  await issue(res,{id,username:ownerUsername});
 }));
 app.post('/api/account/verification-code',limit,wrap(async(req,res)=>{
  if(!verificationEnabled())return res.status(503).json({error:'Email delivery is not set up yet. Please try again later.'});
  if(!await validReferral(req.body?.invite))return res.status(403).json({error:'Invalid referral code.'});
  const email=normalizeEmail(req.body?.email);
  if(!email)return res.status(400).json({error:'Enter a valid email address.'});
  const result=await sendVerificationCode(await connect(),email);
  if(result==='cooldown')return res.status(429).json({error:'Wait one minute before requesting another code.'});
  if(result!=='sent')return res.status(503).json({error:'Email verification is currently unavailable.'});
  res.json({ok:true});
 }));
 app.post('/api/account/register',limit,wrap(async(req,res)=>{
  if(!verificationEnabled())return res.status(503).json({error:'Email delivery is not set up yet. Please try again later.'});
  const {username,email:rawEmail,password,invite,phone,verificationCode}=req.body||{};
  const email=normalizeEmail(rawEmail);
  if(!await validReferral(invite))
   return res.status(403).json({error:'Invalid referral code.'});
  if(typeof username!=='string'||!/^[a-zA-Z0-9_-]{3,32}$/.test(username)||!email||typeof password!=='string'||password.length<12||password.length>128)
   return res.status(400).json({error:'Use a 3–32 character username, valid email and password of at least 12 characters.'});
  if(typeof phone!=='string'||!/^\+[1-9]\d{7,14}$/.test(phone)||typeof verificationCode!=='string'||!/^\d{6}$/.test(verificationCode))
   return res.status(400).json({error:'Enter a valid mobile number and six-digit email code.'});
  const id=randomUUID(), passwordValue=await passwordHash(password);
  const connection=await (await connect()).getConnection();
  try{
   await connection.beginTransaction();
   if(!await checkVerificationCode(connection,email,verificationCode)){
    await connection.commit();
    return res.status(400).json({error:'The email code is invalid or expired.'});
   }
   await connection.execute("INSERT INTO accounts(id,username,email,password_hash,email_verified_at,status) VALUES(?,?,?,?,CURRENT_TIMESTAMP,'active')",
    [id,username,email,passwordValue]);
   await connection.execute('INSERT INTO account_contact(account_id,phone) VALUES(?,?)',[id,phone]);
   await connection.execute('DELETE FROM signup_email_codes WHERE email=?',[email]);
   await connection.commit();
  }catch(error){
   await connection.rollback();
   if(error.code==='ER_DUP_ENTRY')return res.status(409).json({error:'Unable to create account with these details.'});
   throw error;
  }finally{connection.release()}
  await issue(res,{id,username,email_verified_at:true});
 }));
 app.post('/api/account/login',limit,wrap(async(req,res)=>{
  const {username,password}=req.body||{};
  if(typeof username!=='string'||username.length>254||typeof password!=='string'||password.length>128)
   return res.status(400).json({error:'Invalid credentials'});
  const identifier=username.trim();
  const email=normalizeEmail(identifier);
  const db=await connect();
  const select='SELECT id,username,password_hash,status,email_verified_at FROM accounts WHERE ';
  const [rows]=email
   ?await db.execute(select+'email=? AND email_verified_at IS NOT NULL LIMIT 1',[email])
   :await db.execute(select+'username=? LIMIT 1',[identifier]);
  const row=rows[0];
  if(!await check(password,row?.password_hash)||row?.status!=='active')return res.status(401).json({error:'Invalid credentials'});
  await issue(res,row);
 }));
 app.get('/api/account/state',wrap(async(req,res)=>{const raw=token(req);if(!/^[a-f0-9]{64}$/.test(raw))return res.status(401).json({error:'Sign in required'});const [rows]=await (await connect()).execute("SELECT a.id,a.username,a.email_verified_at FROM development_account_sessions s JOIN accounts a ON a.id=s.account_id WHERE s.token=? AND s.expires>? AND a.status='active'",[hash(raw),Date.now()]);if(!rows.length)return res.status(401).json({error:'Sign in required'});res.json(state(rows[0]))}));
 app.post('/api/account/logout',wrap(async(req,res)=>{const raw=token(req);if(/^[a-f0-9]{64}$/.test(raw))await (await connect()).execute('DELETE FROM development_account_sessions WHERE token=?',[hash(raw)]);const {maxAge,...opts}=cookie;res.clearCookie(name,opts);res.json({ok:true})}));
}
