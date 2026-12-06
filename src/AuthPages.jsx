import React,{useId,useState} from 'react';
import {useLocale} from './Locale.jsx';
import './AuthPages.css';

const dialCodes=[['PK','92'],['IN','91'],['BD','880'],['AE','971'],['SA','966'],['GB','44'],['US','1'],['CA','1'],['AU','61'],['DE','49'],['FR','33'],['NG','234'],['ZA','27'],['ID','62'],['MY','60'],['SG','65'],['TR','90'],['CN','86'],['JP','81'],['KR','82']];

function Field({label,children}){
 const id=useId();
 return <div className="na-field"><label htmlFor={id}>{label}<b aria-hidden="true">*</b></label>{React.cloneElement(children,{id})}</div>;
}

function Password({id,value,onChange,login,placeholder}){
 const [visible,setVisible]=useState(false);
 return <div className="na-password">
  <input id={id} type={visible?'text':'password'} required maxLength={128}
   minLength={login?undefined:12} autoComplete={login?'current-password':'new-password'}
   value={value} onChange={onChange} placeholder={placeholder}/>
  {login&&<button type="button" onClick={()=>setVisible(value=>!value)} aria-label={visible?'Hide password':'Show password'} aria-pressed={visible}>
   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="3"/>
    {!visible&&<path d="m3 3 18 18"/>}
   </svg>
  </button>}
 </div>;
}

export default function AuthPages({page,go,onAccount,accountsEnabled,signupEnabled}){
 const {t,code:locale}=useLocale();
 const login=page==='Login',reset=page==='Forgot Password';
 const [values,setValues]=useState({username:'',password:'',confirm:'',region:'PK',mobile:'',email:'',verificationCode:'',invite:''});
 const [message,setMessage]=useState('');
 const [busy,setBusy]=useState(false);
 const [sending,setSending]=useState(false);
 const [mobileTouched,setMobileTouched]=useState(false);
 const [emailMessage,setEmailMessage]=useState('');
 const {username,password,confirm,region,mobile,email,verificationCode,invite}=values;
 const regions=new Intl.DisplayNames([locale],{type:'region'});
 const dial=dialCodes.find(([key])=>key===region)[1];
 const phone='+'+dial+mobile.replace(/[^0-9]/g,'').replace(/^0+/,'');
 const mobileValid=/^\+[1-9]\d{7,14}$/.test(phone)&&mobile.replace(/[^0-9]/g,'').length>=6;
 const emailValid=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
 const complete=username.trim()&&password&&(login||(password.length>=12&&confirm===password&&mobileValid&&emailValid&&/^\d{6}$/.test(verificationCode)&&invite.trim()));
 const available=login?accountsEnabled:signupEnabled;

 function change(name,event){
  const value=event.target.value;
  setValues(current=>({...current,[name]:value,...(name==='email'?{verificationCode:''}:{})}));
  if(name==='email')setEmailMessage('');
 }

 async function getCode(){
  if(!signupEnabled||!emailValid||sending)return;
  if(!invite.trim()){setEmailMessage(t('Enter your referral code first.'));return}
  setSending(true);
  setEmailMessage('');
  try {
   const response=await fetch('/api/account/verification-code',{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:email.trim(),invite:invite.trim()})
   });
   const result=await response.json();
   if(!response.ok)throw new Error(result.error||'Could not send the code.');
   setEmailMessage('Check your email for the six-digit code.');
  } catch(error){setEmailMessage(error.message)}
  finally{setSending(false)}
 }

 async function submit(event){
  event.preventDefault();
  if(!available||!complete||busy)return;
  setBusy(true);
  setMessage('');
  try {
   await onAccount(login?'login':'register',{username:username.trim(),password,
    ...(!login&&{phone,email:email.trim(),verificationCode,invite:invite.trim()})});
  }catch(error){setMessage(error.message)}
  finally{setBusy(false)}
 }

 return <section className={'na-page '+(login?'na-login':reset?'na-reset':'na-register')}>
  <h1>{t(reset?'Forgot Password':login?'Welcome':'Sign up')}</h1>
  {reset?<><p>Password recovery is currently unavailable.</p><button className="na-cancel" onClick={()=>go('Login')}>{t('Log in')}</button></>:<>
   <form onSubmit={submit}>
    <Field label={t(login?'Username/Email':'User name')}>
     <input required maxLength={login?254:32} autoComplete="username" autoCapitalize="none" spellCheck="false"
      value={username} onChange={event=>change('username',event)} placeholder={t(login?'Username/Email':'Please enter user name')}/>
    </Field>
    <Field label={t('Password')}>
     <Password value={password} onChange={event=>change('password',event)} login={login}
      placeholder={t(login?'Password':'Please enter your password')}/>
    </Field>
    {login?<button type="button" className="na-forgot" onClick={()=>go('Forgot Password')}>{t('Forgot Password?')}</button>:<>
     <Field label={t('Confirm password')}>
      <input type="password" required minLength={12} maxLength={128} autoComplete="new-password" value={confirm}
       onChange={event=>change('confirm',event)} placeholder={t('Please re-enter your password')}/>
     </Field>
     {confirm&&confirm!==password&&<p className="na-field-error">{t('Passwords do not match.')}</p>}
     <fieldset className="na-mobile-group">
      <legend>{t('Mobile no.')}<b aria-hidden="true">*</b></legend>
      <div className="na-phone">
       <select aria-label={t('Country calling code')} autoComplete="country" value={region} onChange={event=>change('region',event)}>
        {dialCodes.map(([key,value])=><option key={key} value={key}>+{value} ({regions.of(key)})</option>)}
       </select>
       <input aria-label={t('Mobile no.')} aria-invalid={mobileTouched&&!mobileValid}
        aria-describedby={mobileTouched&&!mobileValid?'mobile-error':undefined} type="tel" required maxLength={24}
        autoComplete="tel-national" value={mobile} placeholder={t('Enter Mobile No.')}
        onChange={event=>change('mobile',event)} onBlur={()=>setMobileTouched(true)}/>
      </div>
      {mobileTouched&&!mobileValid&&<p className="na-field-error" id="mobile-error">{t(mobile?'Enter a valid mobile number.':'Cannot be blank')}</p>}
     </fieldset>
     <Field label={t('Email')}>
      <input type="email" required maxLength={254} autoComplete="email" value={email}
       onChange={event=>change('email',event)} placeholder={t('Please enter your email')}/>
     </Field>
     <div className="na-code">
      <input aria-label={t('Email verification code')} inputMode="numeric" autoComplete="one-time-code" required maxLength={6}
       value={verificationCode} onChange={event=>change('verificationCode',event)} placeholder={t('Email verification code')}/>
      <button type="button" disabled={!signupEnabled||!emailValid||sending} onClick={getCode}>{t(sending?'Sending…':'get')}</button>
     </div>
     {emailMessage&&<p className="na-field-error" role="status">{emailMessage}</p>}
     <Field label={t('Referral code')}>
      <input required maxLength={256} autoComplete="off" value={invite}
       onChange={event=>change('invite',event)} placeholder={t('Please enter your Referral Code')}/>
     </Field>
    </>}
    <button className="na-primary" disabled={!available||!complete||busy||sending}>{t(login?'Confirm':'Sign up')}</button>
    {login&&<button type="button" className="na-cancel" onClick={()=>go('Home')}>{t('Cancel')}</button>}
    {!available&&<p className="na-notice">{t(login?'Sign-in is currently unavailable.':'Registration is currently unavailable.')}</p>}
    {message&&<p className="na-notice" role="status">{message}</p>}
   </form>
   <div className="na-switch">{t(login?"Don’t have an account?":"Have an account?")} <button onClick={()=>go(login?'Sign up':'Login')}>{t(login?'Sign up':'Log in')}</button></div>
  </>}
 </section>
}
