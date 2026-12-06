import React,{useRef,useState} from 'react';
import {HomeIcon} from './HomeArtwork.jsx';
import MissionArtwork from './MissionArtwork.jsx';
import './MissionPage.css';

const tabs=['Mission','Points Store','Share & Win'];
const teamRows=[['A',5],['B',3],['C',2]];
const socials=['Facebook','Instagram','Threads','TikTok','YouTube'];

function Row({icon,title,details,action,onAction,disabled=false}){
 return <li className="mission-row">
  <div className="mission-row-art">{icon}</div>
  <div className="mission-row-copy">
   <strong>{title}</strong>
   {details?.map(text=><p key={text}>{text}</p>)}
  </div>
  <button type="button" className="mission-action" onClick={onAction} disabled={disabled}>{action}</button>
 </li>;
}

export function MissionProfile({displayName,hideBalance,toggleBalance,points,progress,go}){
 return (
  <section className="mission-hero" aria-label="Mission profile">
   <div className="mission-profile">
    <MissionArtwork name="avatar"/>
    <div>
     <div className="mission-profile-name">
      <strong>{hideBalance?'•••••••':displayName}</strong>
      <button type="button" aria-label={hideBalance?'Show balances':'Hide balances'} aria-pressed={hideBalance} onClick={toggleBalance}>
       <MissionArtwork name={hideBalance?'eye-closed':'eye-open'}/>
      </button>
     </div>
     <div className="mission-profile-links">
      <button type="button" onClick={()=>go('Level')}><MissionArtwork name="level"/> Level <span aria-hidden="true">›</span></button>
      <button type="button" onClick={()=>go('Points')}>{hideBalance?'••••':points} Points <span aria-hidden="true">›</span></button>
     </div>
    </div>
   </div>
   <label className="mission-progress"><span>{progress}%</span>
    <progress aria-label="Daily mission progress" max="100" value={progress}/>
   </label>
  </section>
 );
}

export default function MissionPage({displayName,hideBalance,toggleBalance,points,checkedIn,loginClaimed,busy,claim,go,unavailable}){
 const [index,setIndex]=useState(0);
 const tabButtons=useRef([]);
 const progress=Number(checkedIn)*50+Number(loginClaimed)*50;
 function change(next,focus=false){
  const tab=Math.max(0,Math.min(tabs.length-1,next));
  setIndex(tab);
  if(focus)tabButtons.current[tab]?.focus();
 }
 return <section className="missions-page">
  <button className="mission-back" type="button" aria-label="Back to My" onClick={()=>go('My')}>‹</button>
  <MissionProfile displayName={displayName} hideBalance={hideBalance} toggleBalance={toggleBalance}
   points={points} progress={progress} go={go}/>
  <div className="mission-tab-bar">
   <button type="button" aria-label="Previous tab" disabled={index===0} onClick={()=>change(index-1)}>‹</button>
   <div role="tablist" aria-label="Mission sections" onKeyDown={event=>{
    const next={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:tabs.length-1}[event.key];
    if(next!==undefined){event.preventDefault();change(next,true)}
   }}>
    {tabs.map((tab,i)=><button key={tab} ref={node=>{tabButtons.current[i]=node}} role="tab" type="button"
     id={'mission-tab-'+i} aria-selected={index===i} aria-controls="mission-panel" tabIndex={index===i?0:-1}
     onClick={()=>change(i)}>{tab}</button>)}
   </div>
   <button type="button" aria-label="Next tab" disabled={index===tabs.length-1} onClick={()=>change(index+1)}>›</button>
  </div>
  <div role="tabpanel" id="mission-panel" aria-labelledby={'mission-tab-'+index}>
   <ul className="mission-rows">
    {index===0&&<>
     <Row icon={<MissionArtwork name="check-in"/>} title="Check-in" details={['Goal: Daily check-in','Rewards: 0 points']}
      action={checkedIn?'Completed':'Forward'} onAction={()=>go('Check-in Task')} disabled={checkedIn}/>
     <Row icon={<MissionArtwork name="login"/>} title="Login" details={['Goal: Daily login','Rewards: 40 points']}
      action={loginClaimed?'Claimed':'Claim'} onAction={()=>claim('login')} disabled={loginClaimed||busy}/>
     {teamRows.map(([grade,reward])=><Row key={grade} icon={<MissionArtwork name="team"/>} title={'Grade '+grade+' Team Login'}
      details={['Goal: Grade '+grade+' referral login','Rewards: '+reward+' points']} action="Forward" onAction={unavailable}/>)}
    </>}
    {index===1&&<Row icon={<MissionArtwork name="gift"/>} title="Points Lottery"
     details={['Redemption conditions','Costs 50 points']} action="Redeem" onAction={unavailable}/>}
    {index===2&&socials.map(name=><Row key={name}
     icon={name==='Threads'?<span className="mission-threads" aria-hidden="true">@</span>:<HomeIcon name={name}/>}
     title={name} action={['Facebook','YouTube'].includes(name)?'Unavailable':'Join'} onAction={unavailable}/>)}
   </ul>
  </div>
 </section>;
}
