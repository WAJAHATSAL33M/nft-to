import React,{useState} from 'react';
import './CommunityContributions.css';
import './CommunityEnthusiasts.css';
const ranges=['All','Today','Yesterday','Week','Month'];
const dayKey=value=>{const d=new Date(value);if(!Number.isFinite(d.getTime()))return '';const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d);const get=t=>parts.find(x=>x.type===t)?.value;return get('year')+'-'+get('month')+'-'+get('day')};
export default function CommunityEnthusiasts({go,members=[]}){
 const [range,setRange]=useState('All'),[date,setDate]=useState('');
 const now=Date.now(),today=dayKey(now);
 const filtered=members.filter(r=>{const d=dayKey(r.registeredAt);if(date)return d===date;if(range==='Today')return d===today;if(range==='Yesterday')return d===dayKey(now-86400000);if(range==='Week')return d>=dayKey(now-6*86400000)&&d<=today;if(range==='Month')return d>=dayKey(now-29*86400000)&&d<=today;return true});
 const count=(tier,valid)=>filtered.filter(r=>(!tier||r.tier===tier)&&(!valid||r.valid===true)).length;
 const stats=[['Total Registered Member',count(null,false)],['Total Valid Member',count(null,true)],...['A','B','C'].flatMap(t=>[['Member '+t,count(t,false)],['Valid '+t,count(t,true)]])];
 return <section className="cc-page ce-page"><div className="cc-heading"><button type="button" aria-label="Back to My" onClick={()=>go('My')}>‹</button><h1>Community Enthusiasts</h1></div><div className="cc-filters"><label className="cc-date"><input type="date" aria-label="Select date" value={date} onChange={e=>{setDate(e.target.value);setRange('All')}}/>{!date&&<span>Select date</span>}</label><div className="cc-ranges" role="group" aria-label="Date range">{ranges.map(x=><button key={x} className={!date&&range===x?'active':''} aria-pressed={!date&&range===x} onClick={()=>{setDate('');setRange(x)}}>{x}</button>)}</div></div><div className="ce-stats" aria-live="polite">{stats.map(([label,value])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></section>
}
