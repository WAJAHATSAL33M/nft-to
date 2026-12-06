import React,{useEffect,useId,useRef} from 'react';
import {useLocale} from './Locale.jsx';
import './EmailVerificationPopup.css';

export default function EmailVerificationPopup({result,onClose}){
 const dialog=useRef(null);
 const title=useId();
 const {t}=useLocale();
 const kind=result?.kind;
 const titleText=kind==='sent'?'Get verification code in mailbox':kind==='unavailable'?'Service currently unavailable':'Email verification';
 const badge=kind==='sent'?'email-verification-badge.webp':kind==='unavailable'?'service-unavailable-badge.webp':null;
 useEffect(()=>{
  const node=dialog.current;
  if(result&&!node.open)node.showModal();
  if(!result&&node.open)node.close();
 },[result]);

 return <dialog ref={dialog} className="email-verification-popup" data-kind={kind} aria-labelledby={title}
  onClose={onClose} onClick={event=>{if(event.target===event.currentTarget)dialog.current.close()}}>
  <section className="email-verification-panel">
   <button className="email-verification-close" type="button" aria-label={t('Close')}
    onClick={()=>dialog.current.close()}>×</button>
   {badge&&<img src={'/home-art/'+badge} alt="" width="128" height="128"/>}
   <h2 id={title}>{t(titleText)}</h2>
   {result?.kind==='error'&&<p>{result.message}</p>}
  </section>
 </dialog>;
}
