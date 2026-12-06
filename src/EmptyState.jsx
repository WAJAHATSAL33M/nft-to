import React,{useId} from 'react';
import './EmptyState.css';
export default function EmptyState({label='No Data Available',description}){
 const id=useId().replace(/:/g,'');const u=x=>'url(#'+id+x+')';
 return <div className="nova-empty-state" role="status"><svg viewBox="0 0 152 124" aria-hidden="true" className="nova-empty-art"><defs>
 <linearGradient id={id+'orb'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffdbf2"/><stop offset=".55" stopColor="#e1cafa"/><stop offset="1" stopColor="#c2e9f1"/></linearGradient>
 <linearGradient id={id+'paper'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#f2e5fb"/></linearGradient>
 <linearGradient id={id+'accent'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f98dc9"/><stop offset="1" stopColor="#da5ba9"/></linearGradient>
 <linearGradient id={id+'line'}><stop stopColor="#b8ddec"/><stop offset="1" stopColor="#c0a6ee"/></linearGradient>
 <filter id={id+'blur'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
 </defs><ellipse cx="77" cy="109" rx="43" ry="5" fill="#b87bbd" opacity=".13" filter={u('blur')}/><circle cx="76" cy="61" r="47" fill={u('orb')} opacity=".82"/><circle cx="76" cy="61" r="41" fill="none" stroke="#fff" strokeOpacity=".7" strokeDasharray="3 5"/>
 <g transform="rotate(-7 74 60)"><rect x="43" y="27" width="67" height="77" rx="9" fill="#ad8cca" opacity=".17" transform="translate(2 3)"/><rect x="43" y="27" width="67" height="77" rx="9" fill={u('paper')} stroke="#fff" strokeWidth="1.5"/><path d="M44 39h65" stroke="#e5d0ef"/><rect x="52" y="45" width="47" height="4" rx="2" fill={u('line')}/><rect x="52" y="56" width="39" height="4" rx="2" fill={u('line')}/><rect x="52" y="67" width="27" height="4" rx="2" fill={u('line')}/><rect x="52" y="78" width="22" height="4" rx="2" fill="#dfc8ec"/></g>
 <g transform="rotate(7 111 29)"><rect x="94" y="15" width="35" height="18" rx="6" fill={u('paper')} stroke="#fff"/><path d="M104 33v5l7-5" fill="#f5e9fb"/>{[103,112,121].map(x=><circle key={x} cx={x} cy="24" r="1.7" fill="#b28cdb"/>)}</g>
 <g><rect x="25" y="66" width="34" height="39" rx="6" fill={u('paper')} stroke="#fff"/>{[75,83,91].map(y=><rect key={y} x="31" y={y} width={y===91?15:21} height="3" rx="1.5" fill="#acdce6"/>)}</g>
 <circle cx="101" cy="82" r="19" fill="#fff3fa" stroke="#fff" strokeWidth="2"/><path d="m94 75 14 14m0-14L94 89" fill="none" stroke={u('accent')} strokeWidth="6" strokeLinecap="round"/>
 <path d="M27 27v12m-6-6h12M125 91v10m-5-5h10M75 10v8m-4-4h8" stroke="#b2c8e8" strokeWidth="2.5" strokeLinecap="round"/><circle cx="131" cy="51" r="2.5" fill="#e4a4d6"/><circle cx="19" cy="58" r="2" fill="#c8afea"/><path d="m66 108 3-5 3 5-3 5z" fill="#d6b6ef"/>
 </svg><strong>{label}</strong>{description&&<p>{description}</p>}</div>
}
