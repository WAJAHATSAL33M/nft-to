import React,{useState} from 'react';
import {TokenIcon} from './TokenIcon.jsx';
import EmptyState from './EmptyState.jsx';
import './CommunityContributions.css';
const ranges=['All','Today','Yesterday','Week','Month'];
const tiers=['A','B','C'];
const dayKey=value=>{const d=new Date(value);if(!Number.isFinite(d.getTime()))return '';const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d);const get=t=>p.find(x=>x.type===t)?.value;return get('year')+'-'+get('month')+'-'+get('day')};
export default function CommunityContributions({go,hideBalance,contributions=[]}){
 const [range,setRange]=useState('All'),[date,setDate]=useState(''),[tier,setTier]=useState('A');
 const now=Date.now(),today=dayKey(now);
 const filtered=contributions.filter(r=>{if(!tiers.includes(r.tier)||!Number.isFinite(r.rebate))return false;const d=dayKey(r.date);if(date)return d===date;if(range==='Today')return d===today;if(range==='Yesterday')return d===dayKey(now-86400000);if(range==='Week')return d>=dayKey(now-6*86400000)&&d<=today;if(range==='Month')return d>=dayKey(now-29*86400000)&&d<=today;return true});
 const sum=t=>filtered.filter(r=>!t||r.tier===t).reduce((a,r)=>a+r.rebate,0);
 const amount=n=>hideBalance?'••••':Number(n.toFixed(2)).toLocaleString('en-US');
 const members=filtered.filter(r=>r.tier===tier);
 return <section className="cc-page"><div className="cc-heading"><button type="button" aria-label="Back to My" onClick={()=>go('My')}>‹</button><h1>Community Contributions</h1></div><div className="cc-filters"><label className="cc-date"><input type="date" aria-label="Select Date" value={date} onChange={e=>{setDate(e.target.value);setRange('All')}}/>{!date&&<span>Select Date</span>}</label><div className="cc-ranges" role="group" aria-label="Date range">{ranges.map(x=><button key={x} className={!date&&range===x?'active':''} aria-pressed={!date&&range===x} onClick={()=>{setDate('');setRange(x)}}>{x}</button>)}</div></div><div className="cc-summary">{[['All rebates',null],['Rebate A','A'],['Rebate B','B'],['Rebate C','C']].map(([label,t])=><div key={label}><strong><TokenIcon/> {amount(sum(t))}</strong><span>{label}</span></div>)}</div><div className="cc-tabs" role="group" aria-label="Member tier">{tiers.map(x=><button key={x} className={tier===x?'active':''} aria-pressed={tier===x} onClick={()=>setTier(x)}>{x}Member</button>)}</div><div className="cc-table"><div className="cc-table-head"><strong>{tier}Member</strong><strong>Rebate</strong></div>{members.length?members.map((r,i)=><div key={i} className="cc-row"><span>{r.member||'Member'}</span><strong><TokenIcon/> {amount(r.rebate)}</strong></div>):<EmptyState/>}</div></section>
}
