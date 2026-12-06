import React,{useState} from 'react';
import {useLocale} from './Locale.jsx';
import './AuthPages.css';

export default function AuthPages({page,go,onAccount,accountsEnabled,signupEnabled}){
 const {t}=useLocale();
 const login=page==='Login',reset=page==='Forgot Password';
 const [username,setUsername]=useState('');
 const [password,setPassword]=useState('');
 const [email,setEmail]=useState('');
 const [invite,setInvite]=useState('');
 const [confirm,setConfirm]=useState('');
 const [message,setMessage]=useState('');
 const [busy,setBusy]=useState(false);
 const [showPassword,setShowPassword]=useState(false);
 const available=login?accountsEnabled:signupEnabled;

 async function submit(event){
  event.preventDefault();
  if(!available||busy)return;
  if(!login&&password!==confirm){setMessage('Passwords do not match.');return}
  setBusy(true);
  setMessage('');
  try{await onAccount(login?'login':'register',{username,password,...(!login&&{email,invite})})}
  catch(error){setMessage(error.message)}
  finally{setBusy(false)}
 }

 return <section className="na-page">
  <h1>{t(reset?'Forgot Password':login?'Sign in':'Sign up')}</h1>
  {reset?<p>Password recovery is currently unavailable.</p>:<form onSubmit={submit}>
   <label className="na-field">{t('Username')}<input required value={username} autoComplete="username" onChange={event=>setUsername(event.target.value)}/></label>
   {!login&&<label className="na-field">{t('Email')}<input type="email" required value={email} autoComplete="email" onChange={event=>setEmail(event.target.value)}/></label>}
   <label className="na-field">{t('Password')}<input type={showPassword?'text':'password'} required maxLength={128} minLength={login?undefined:12} value={password}
    autoComplete={login?'current-password':'new-password'} onChange={event=>setPassword(event.target.value)}/></label>
   <label><input type="checkbox" checked={showPassword} onChange={event=>setShowPassword(event.target.checked)}/> {t('Show password')}</label>
   {!login&&<>
    <label className="na-field">{t('Confirm password')}<input type="password" required autoComplete="new-password" value={confirm} onChange={event=>setConfirm(event.target.value)}/></label>
    <label className="na-field">{t('Invitation code')}<input type="password" required maxLength={256} value={invite} onChange={event=>setInvite(event.target.value)}/></label>
   </>}
   <button className="na-primary" disabled={!available||busy}>{t(login?'Sign in':'Sign up')}</button>
   {!available&&<p className="na-notice">{login?'Sign-in is currently unavailable.':'Registration is currently unavailable.'}</p>}
   {message&&<p className="na-notice" role="status">{message}</p>}
  </form>}
  <div className="na-switch"><button onClick={()=>go(login?'Sign up':'Login')}>{t(login?'Sign up':'Sign in')}</button></div>
 </section>
}
