import React,{useEffect,useState} from 'react';
import {MissionProfile} from './MissionPage.jsx';

const presets=[['Today',0],['Yesterday',1],['Week',6],['Month',29]];
const missionLabels={login:'Daily login','check-in':'Daily check-in'};

function dateRange(offset){
 const now=new Date();
 const today=now.toISOString().slice(0,10);
 now.setUTCDate(now.getUTCDate()-offset);
 const from=now.toISOString().slice(0,10);
 return {from,to:offset===1?from:today};
}

export default function PointsHistoryPage({displayName,hideBalance,toggleBalance,points,progress,go,back,unavailable}){
 const [preset,setPreset]=useState('Today');
 const [range,setRange]=useState(()=>dateRange(0));
 const [page,setPage]=useState(1);
 const [response,setResponse]=useState(null);
 const [showDates,setShowDates]=useState(false);
 const valid=Boolean(range.from&&range.to&&range.from<=range.to);
 const query=new URLSearchParams({...range,page:String(page)}).toString();

 useEffect(()=>{
  if(!valid)return;
  const request=new AbortController();
  fetch('/api/account/points-history?'+query,{signal:request.signal})
   .then(async result=>{
    if(!result.ok)throw Error('Unable to load points history.');
    const data=await result.json();
    if(!request.signal.aborted)setResponse({query,data});
   })
   .catch(()=>{if(!request.signal.aborted)setResponse({query,error:true})});
  return ()=>request.abort();
 },[query,valid]);
 const result=response?.query===query?response:null;
 function setDate(key,value){
  setPreset('');
  setRange(current=>({...current,[key]:value}));
  setPage(1);
 }

 return <section className="missions-page points-history-page" aria-label="Points history">
  <button className="mission-back" type="button" aria-label="Back" onClick={back}>‹</button>
  <MissionProfile displayName={displayName} hideBalance={hideBalance} toggleBalance={toggleBalance} points={points} progress={progress} go={go}/>
  <div className="points-history-filters">
   <button type="button" className="points-range-toggle" aria-expanded={showDates} onClick={()=>setShowDates(value=>!value)}>
    {range.from||'Start date'} – {range.to||'End date'}
   </button>
   {showDates&&<div className="points-date-fields">
    <label>Start date<input type="date" value={range.from} onChange={event=>setDate('from',event.target.value)}/></label>
    <label>End date<input type="date" value={range.to} onChange={event=>setDate('to',event.target.value)}/></label>
   </div>}
   <div className="points-presets" role="group" aria-label="Date presets">
    {presets.map(([name,offset])=><button type="button" key={name} aria-pressed={preset===name} onClick={()=>{
     setPreset(name);setRange(dateRange(offset));setPage(1);
    }}>{name}</button>)}
   </div>
  </div>
  <div aria-live="polite" className="points-results">
   {!valid?<p>Select a valid date range.</p>:!result?<p>Loading points history…</p>:result.error?
    <button className="mission-action" onClick={unavailable}>Unable to load points history</button>:
    result.data.rewards.length?<ul className="points-reward-list">
     {result.data.rewards.map(row=><li key={row.day+row.mission}>
      <div><strong>{missionLabels[row.mission]||row.mission}</strong><time dateTime={row.day}>{row.day}</time></div>
      <span>{hideBalance?'••••':'+'+row.points} pts</span>
     </li>)}
    </ul>:<p>No rewards in this date range.</p>}
  </div>
  <nav className="points-pagination" aria-label="Points history pages">
   <button aria-label="Previous page" disabled={page===1} onClick={()=>setPage(value=>value-1)}>‹</button>
   <span aria-current="page">{page}</span>
   <button aria-label="Next page" disabled={!result?.data?.hasNext} onClick={()=>setPage(value=>value+1)}>›</button>
  </nav>
 </section>;
}
