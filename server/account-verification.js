import {createHmac,randomInt,timingSafeEqual} from 'node:crypto';

const lifetime=10*60_000;
const resendDelay=60_000;
const maxAttempts=5;

export const verificationEnabled=()=>Boolean(process.env.RESEND_API_KEY&&process.env.NOVA_EMAIL_FROM
 &&(process.env.NOVA_EMAIL_CODE_SECRET||'').length>=32);

export function normalizeEmail(value){
 if(typeof value!=='string')return null;
 const email=value.trim().toLowerCase();
 return email.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?email:null;
}

function digest(email,code){
 return createHmac('sha256',process.env.NOVA_EMAIL_CODE_SECRET).update(email+'\0'+code).digest();
}

export async function sendVerificationCode(db,email){
 const code=String(randomInt(0,1_000_000)).padStart(6,'0');
 const mac=digest(email,code);
 const now=Date.now();
 await db.execute('INSERT IGNORE INTO signup_email_codes(email) VALUES(?)',[email]);
 const [claim]=await db.execute(
  'UPDATE signup_email_codes SET digest=?, issued_at=?, expires_at=?, attempts=0 WHERE email=? AND issued_at<=?',
  [mac,now,now+lifetime,email,now-resendDelay]
 );
 if(!claim.affectedRows)return 'cooldown';
 try{
  const response=await fetch('https://api.resend.com/emails',{
   method:'POST',signal:AbortSignal.timeout(8000),
   headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},
   body:JSON.stringify({
    from:process.env.NOVA_EMAIL_FROM,to:[email],subject:'Nova Love NFT verification code',
    text:'Your Nova Love NFT sign-up code is '+code+'. It expires in 10 minutes.'
   })
  });
  if(!response.ok)return 'unavailable';
  return 'sent';
 }catch{return 'unavailable'}
}

export async function checkVerificationCode(connection,email,code){
 const [rows]=await connection.execute(
  'SELECT digest, expires_at, attempts FROM signup_email_codes WHERE email=? FOR UPDATE',[email]
 );
 const challenge=rows[0];
 if(!challenge?.digest||Number(challenge.expires_at)<=Date.now()||challenge.attempts>=maxAttempts)return false;
 if(timingSafeEqual(challenge.digest,digest(email,code)))return true;
 await connection.execute('UPDATE signup_email_codes SET attempts=attempts+1 WHERE email=?',[email]);
 return false;
}
