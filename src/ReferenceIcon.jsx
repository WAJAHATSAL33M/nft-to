import React, { useId } from 'react';

// Original, transparent vector artwork drawn against the My dashboard reference.
// Every glyph shares a 32-unit coordinate system; section icons and shortcuts
// use the same optical stroke weight at their respective display sizes.
const Layer = () => <><path d="M16 4 3 11l13 7 13-7L16 4Z"/><path d="m3 16 13 7 13-7M3 21l13 7 13-7"/></>;
const Group = () => <><circle cx="16" cy="10" r="5"/><path d="M8 28v-3a8 8 0 0 1 16 0v3M8 6a5 5 0 0 0 0 10M24 6a5 5 0 0 1 0 10M2 26v-3a7 7 0 0 1 5-6M30 26v-3a7 7 0 0 0-5-6"/></>;
const Duo = () => <><circle cx="11" cy="10" r="6"/><path d="M2 29v-3a9 9 0 0 1 18 0v3M21 4a6 6 0 1 1 0 12M23 19a8 8 0 0 1 7 8v2"/></>;
const Gavel = () => <g transform="rotate(-43 16 16)"><rect x="7" y="3" width="18" height="4" rx="1.3"/><path d="M10 7v7m12-7v7"/><rect x="7" y="14" width="18" height="4" rx="1.3"/><rect x="14" y="18" width="4" height="12" rx="1.8"/></g>;
const Coins = () => <><path d="M15 10V7c0-2.7 3.6-4.7 8-4.7s7 2 7 4.7v14c0 2.8-3.8 4.8-9 4.8M15 7c0 2.7 3.6 4.7 8 4.7s7-2 7-4.7M22 16c4.5 0 8-2 8-4.5M22 21c4.5 0 8-2 8-4.5"/><ellipse cx="12" cy="15.5" rx="10" ry="4.7"/><path d="M2 15.5v10c0 2.7 4.5 4.7 10 4.7s10-2 10-4.7v-10M2 20.5c0 2.7 4.5 4.7 10 4.7s10-2 10-4.7"/></>;
const Wallet = () => <><path d="M3 10V7a3.5 3.5 0 0 1 3.3-3.5L25 2v6"/><rect x="3" y="8" width="26" height="21" rx="4"/><path d="M29 15h-9a4.2 4.2 0 0 0 0 8.4h9"/><circle cx="20" cy="19.2" r="1" fill="currentColor" stroke="none"/></>;
const Star = () => <path d="m16 3 4.1 8.4 9.3 1.3-6.7 6.5 1.6 9.2-8.3-4.4-8.3 4.4 1.6-9.2-6.7-6.5 9.3-1.3L16 3Z"/>;
const Shield = () => <><path d="M16 3c4.4 3.5 8.4 4.6 12 5v9c0 6.1-5.5 10.6-12 13C9.5 27.6 4 23.1 4 17V8c3.6-.4 7.6-1.5 12-5Z"/><path d="m16 10 2 4 4.5.6-3.3 3.2.8 4.5-4-2.1-4 2.1.8-4.5-3.3-3.2 4.5-.6 2-4Z" fill="currentColor" stroke="none"/></>;
const Bolt = () => <path d="M13 3h11l-6 10h8L10 30l4-13H6l7-14Z"/>;
const Trophy = () => <><path d="M7 4h18v9a9 9 0 0 1-18 0V4ZM7 7H2v4a7 7 0 0 0 7 7M25 7h5v4a7 7 0 0 1-7 7M16 22v7M10 29h12"/><path fill="#ffd268" stroke="#e5a43f" strokeWidth="1" d="m16 8 2 4 4.5.6-3.3 3.2.8 4.5-4-2.1-4 2.1.8-4.5-3.3-3.2 4.5-.6 2-4Z"/></>;
const Clipboard = () => <><path d="M10 5H5a3 3 0 0 0-3 3v20a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V8a3 3 0 0 0-3-3h-5"/><path d="M10 5a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4H10V5ZM8 14h16M8 19h16M8 24h11"/></>;
const Share = () => <><circle cx="24.5" cy="6" r="5"/><circle cx="7" cy="16" r="5"/><circle cx="24.5" cy="26" r="5"/><path d="m11.4 13.5 8.7-5m-8.7 10 8.7 5"/></>;
const Cart = () => <><path d="M2 3h4l5 20h15l4-15H7"/><circle cx="12" cy="28" r="2" fill="currentColor" stroke="none"/><circle cx="25" cy="28" r="2" fill="currentColor" stroke="none"/></>;
const Document = () => <><path d="M6 2h13l7 7v20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1ZM19 2v8h7M9 15h13M9 20h13M9 25h9"/></>;
const Withdraw = () => <><rect x="3" y="3" width="26" height="26" rx="2.8"/><path d="M16 25V8m-7 7 7-7 7 7"/></>;
const Refresh = () => <><path d="M28 4v9h-9M4 28v-9h9M27.5 12A12 12 0 0 0 5 10M4.5 20A12 12 0 0 0 27 22"/></>;
const Cube = () => <><path d="M16 2 3 9.5v13L16 30l13-7.5v-13L16 2Z"/><path d="m3 9.5 13 7.5 13-7.5M16 17v13"/></>;
const Cap = () => <><path d="m1 10 15-6 15 6-15 6-15-6ZM6 12v12q10 7 20 0V12M31 10v12"/></>;
const Gear = () => {const points=[];for(let i=0;i<48;i++){const a=(i/48)*Math.PI*2-Math.PI/2;const r=[13.6,15,15,13.6,11.8,11.8][i%6];points.push([16+Math.cos(a)*r,16+Math.sin(a)*r].map(n=>n.toFixed(2)).join(','));}return <><polygon points={points.join(' ')}/><circle cx="16" cy="16" r="5.2"/></>};
const Gallery = () => <><rect x="2.5" y="2.5" width="27" height="27" rx="6"/><circle cx="23" cy="9" r="2.1"/><path d="m5 24 7-10 6 7 4-5 5 8H5Z"/></>;
const UserSettings = () => <><circle cx="13" cy="9" r="5.5"/><path d="M3 29v-3a10 10 0 0 1 18-6"/><circle cx="24" cy="23" r="5"/><path d="M24 15v3m0 10v3m-8-8h3m10 0h3m-14-6 2 2m8 8 2 2m0-12-2 2m-8 8-2 2"/></>;
const PasswordLock = () => <><rect x="5" y="13" width="22" height="17" rx="4"/><path d="M10 13V8a6 6 0 0 1 12 0v5"/><circle cx="16" cy="20" r="2"/><path d="M16 22v3"/></>;
const Authenticator = () => <><circle cx="16" cy="16" r="13" stroke="#9b78bd" strokeWidth="1.7"/><path d="M16 3a13 13 0 0 1 11.2 6.4" stroke="#e866a4" strokeWidth="3"/><path d="M27.2 9.4A13 13 0 0 1 27 23" stroke="#84bfe1" strokeWidth="3"/><path d="M27 23A13 13 0 0 1 6 24" stroke="#a18bd6" strokeWidth="3"/><path d="M6 24A13 13 0 0 1 16 3" stroke="#75cdb8" strokeWidth="3"/><path d="M23 11a8 8 0 1 0 1 7H16v-4h11v3c0 6-4.5 11-11 11" strokeWidth="2.2"/><path d="m12 17 3 3 5-6" stroke="#e86cae" strokeWidth="2"/></>;
const CopyMark = () => <><rect x="10" y="10" width="19" height="20" rx="3"/><path d="M22 6V3H3v20h3"/></>;
const EditMark = () => <><path d="M4 20 23 2l7 7L11 28l-8 2 1-10Zm15-14 7 7M4 20l7 8"/></>;
const artwork={'Google Verification':Authenticator,'User Settings':UserSettings,'Change Password':PasswordLock,'Copy':CopyMark,'Edit':EditMark,
'Comprehensive':Layer,'Reserve income':Shield,'Team':Group,'Activity':Bolt,'Bid':Gavel,'Stake income':Coins,'My Team':Group,'Community enthusiasts':Duo,'Community contributions':Trophy,'Community orders':Clipboard,'Referral':Share,'Orders':Cart,'My Bid':Gavel,'Check-in Task':Clipboard,'NOVA Finance':Coins,'Growth Finance':Coins,'Details':Document,'Deposit':Wallet,'Withdraw':Withdraw,'Quick Access':Layer,'Assets':Wallet,'Earn':Coins,'Reserve':Refresh,'Stake':Cube,'Common Functions':Star,'Tutorials':Cap,'Settings':Gear,'Mint':Gavel,'Collection':Gallery
};
const tones={
'Community enthusiasts':['#8551bf','#e85aa8'],'Community contributions':['#e44998','#ed9e3e'],'Community orders':['#8851c9','#e755aa'],'Referral':['#d5338c','#e779ae'],'My Bid':['#d83b9c','#e97ab6'],'Details':['#9450c8','#e96db1'],'Deposit':['#a343c4','#e64fac'],'Withdraw':['#a54ac8','#e6529e'],'Assets':['#a344c5','#d94eae'],'Earn':['#8255bf','#b66bdc'],'Reserve':['#9e4dca','#e451b1'],'Stake':['#8d4fc4','#c058c9'],'Tutorials':['#9a4dc6','#e66db9'],'Settings':['#9946c1','#cb66d6'],'Mint':['#7857c4','#9a75d4'],'Collection':['#8e53c7','#a768d7']
};
export default function ReferenceIcon({name}){
 const id='nova-glyph-'+useId().replace(/[^a-zA-Z0-9_-]/g,'');
 const Artwork=artwork[name];
 if(!Artwork)return null;
 const tone=tones[name]||['#d83e89','#eb64a5'];
 return <svg className="reference-vector" viewBox="-1 -1 34 34" fill="none" stroke={'url(#'+id+')'} color={tone[0]} strokeWidth="2.05" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><defs><linearGradient id={id} x1="0%" y1="0%" x2="75%" y2="100%"><stop offset="0" stopColor={tone[0]}/><stop offset="1" stopColor={tone[1]}/></linearGradient></defs><g style={{filter:"drop-shadow(0px 0.65px 0.35px "+tone[1]+"55)"}}><Artwork/></g><g stroke="#fff" strokeWidth=".5" opacity=".26" transform="translate(0,-.45)" style={{pointerEvents:"none"}}><Artwork/></g></svg>;
}
