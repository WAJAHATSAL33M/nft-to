import React,{useEffect,useId,useRef} from 'react';
import {useLocale} from './Locale.jsx';
import './EmailVerificationPopup.css';

export default function EmailVerificationPopup({result,onClose}){
 const dialog=useRef(null);
 const title=useId();
 const {t}=useLocale();
 useEffect(()=>{
  const node=dialog.current;
  if(result&&!node.open)node.showModal();
  if(!result&&node.open)node.close();
 },[result]);

 return <dialog ref={dialog} className="email-verification-popup" aria-labelledby={title}
  onClose={onClose} onClick={event=>{if(event.target===event.currentTarget)dialog.current.close()}}>
  <section className="email-verification-panel">
   <button className="email-verification-close" type="button" aria-label={t('Close')}
    onClick={()=>dialog.current.close()}>×</button>
   {result?.kind==='sent'&&<img src="/home-art/email-verification-badge.webp" alt="" width="128" height="128"/>}
   <h2 id={title}>{t(result?.kind==='sent'?'Get verification code in mailbox':'Email verification')}</h2>
   {result?.kind==='error'&&<p>{result.message}</p>}
  </section>
 </dialog>;
}
