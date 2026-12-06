import React,{useState} from 'react';

export default function OwnerSetup({onAccount,go}){
 const [activationCode,setActivationCode]=useState('');
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [message,setMessage]=useState('');
 const [busy,setBusy]=useState(false);

 async function activate(event){
  event.preventDefault();
  if(busy)return;
  setBusy(true);
  setMessage('');
  try{
   await onAccount('owner-setup',{activationCode:activationCode.trim(),email:email.trim(),password});
   window.history.replaceState(null,'',window.location.pathname+window.location.search);
  }catch(error){setMessage(error.message)}
  finally{setBusy(false)}
 }

 return <section className="na-page na-register">
  <h1>Activate owner account</h1>
  <form onSubmit={activate}>
   <label className="na-field">Activation code<input type="password" required maxLength={256} value={activationCode}
    onChange={event=>setActivationCode(event.target.value)} autoComplete="off"/></label>
   <label className="na-field">Email<input type="email" required maxLength={254} value={email}
    onChange={event=>setEmail(event.target.value)} autoComplete="email"/></label>
   <label className="na-field">Password<input type="password" required minLength={12} maxLength={128} value={password}
    onChange={event=>setPassword(event.target.value)} autoComplete="new-password"/></label>
   <button className="na-primary" disabled={busy}>{busy?'Activating…':'Activate account'}</button>
   <button type="button" className="na-cancel" onClick={()=>{window.history.replaceState(null,'',window.location.pathname+window.location.search);go('Login')}}>Log in</button>
   {message&&<p className="na-notice" role="status">{message}</p>}
  </form>
 </section>;
}
