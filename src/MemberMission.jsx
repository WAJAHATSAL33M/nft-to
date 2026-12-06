import React, {useState} from 'react';
import './MemberMission.css';

const fields = ['Principal', 'Release rate (this time)', 'Released Normal Balance', 'Released Locked Asset'];

export default function MemberMission({go}) {
 const [currency, setCurrency] = useState('USDT');

 return <section className="member-mission">
  <div className="page-title">
   <button aria-label="Back to My" onClick={()=>go('My')}>‹</button>
   <h1>Member Mission</h1>
  </div>
  <section className="panel member-mission-card" aria-labelledby="unlock-progress">
   <h2 id="unlock-progress">Unlock Asset Progress</h2>
   <div className="between member-activation"><span>Activated on</span><span>—</span></div>
   <div className="account-tabs" role="group" aria-label="Asset currency">
    {['USDT','NOVA'].map(asset=><button key={asset} type="button" aria-pressed={asset===currency}
     className={asset===currency?'selected':''} onClick={()=>setCurrency(asset)}>{asset}</button>)}
   </div>
   <p className="member-progress-count">0 / 0</p>
   <progress aria-label={currency+' unlock progress'} max="1" value="0"/>
   <dl key={currency}>{fields.map(label=><div className="between" key={label}><dt>{label}</dt><dd>—</dd></div>)}</dl>
   <p className="muted">No unlock plan has been activated.</p>
  </section>
 </section>;
}
