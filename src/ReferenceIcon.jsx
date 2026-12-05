import React from 'react';
const layers='M12 2 2 7l10 5 10-5-10-5ZM2 11l10 5 10-5M2 15l10 5 10-5';
const people='M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-2a7 7 0 0 1 14 0v2M16 3a4 4 0 0 1 0 8M18 13a6 6 0 0 1 4 6v2';
const coins='M3 10c0-2 4-3.5 8-3.5s8 1.5 8 3.5-4 3.5-8 3.5S3 12 3 10Zm0 0v4c0 2 4 3.5 8 3.5s8-1.5 8-3.5v-4M3 14v4c0 2 4 3.5 8 3.5s8-1.5 8-3.5v-4M12 6.5V5c0-2 2.5-3 5.5-3S23 3 23 5v8c0 1.4-1.5 2.5-4 3M12 5c0 2 2.5 3 5.5 3S23 7 23 5M19 12c2.5-.4 4-1.4 4-3';
const wallet='M3 7V5a2 2 0 0 1 2-2h13v4M3 7h16a2 2 0 0 1 2 2v11H5a2 2 0 0 1-2-2V7Zm18 4h-6a3 3 0 0 0 0 6h6M16 14h.1';
const gavel='M7 3l9 9-4 4-9-9 4-4ZM14 2l8 8-3 3-8-8M10 14 3 21a1.4 1.4 0 0 1-2-2l7-7';
const icons={
'Comprehensive':layers,'Quick Access':layers,
'Reserve income':'M12 2 3 5v7c0 5 5 8 9 10 4-2 9-5 9-10V5l-9-3ZM12 7l1.3 2.7 3 .4-2.2 2.1.6 3-2.7-1.4-2.7 1.4.6-3-2.2-2.1 3-.4L12 7Z',
'Team':people,'My Team':people,'Community enthusiasts':people,
'Activity':'M13 2 4 14h7l-1 8 10-13h-7l2-7Z',
'Bid':gavel,'My Bid':gavel,'Mint':gavel,
'Stake income':coins,'Earn':coins,
'Community contributions':'M7 3h10v7a5 5 0 0 1-10 0V3ZM7 5H3v3a4 4 0 0 0 4 4M17 5h4v3a4 4 0 0 1-4 4M12 15v6M8 21h8',
'Community orders':'M8 4H5a2 2 0 0 0-2 2v15h18V6a2 2 0 0 0-2-2h-3M9 2h6l1 5H8l1-5ZM7 11h10M7 15h10M7 18h7',
'Referral':'M18 8a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM5 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM18 23a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM8 11l7-5M8 15l7 4',
'Orders':'M1 3h3l4 14h12l3-11H5M9 21h.1M19 21h.1',
'Details':'M5 2h10l5 5v15H5V2Zm10 0v6h5M8 12h9M8 16h9M8 19h6',
'Deposit':wallet,'Assets':wallet,
'Withdraw':'M3 3h18v18H3zM12 17V7m-5 5 5-5 5 5',
'Reserve':'M21 3v6h-6M3 21v-6h6M21 9A9 9 0 0 0 5 5l-2 4M3 15a9 9 0 0 0 16 4l2-4',
'Stake':'m12 2 10 5.5v9L12 22 2 16.5v-9L12 2ZM2 7.5l10 5.5 10-5.5M12 13v9',
'Common Functions':'m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z',
'Tutorials':'m1 8 11-5 11 5-11 5L1 8Zm5 3v7c4 3 8 3 12 0v-7M23 8v8',
'Settings':'M10 2h4l.6 3 2 .9 2.7-1.5 2.8 2.8-1.5 2.7.9 2 3 .6v4l-3 .6-.9 2 1.5 2.7-2.8 2.8-2.7-1.5-2 .9-.6 3h-4l-.6-3-2-.9-2.7 1.5L2 23l1.5-2.7-.9-2-3-.6v-4l3-.6.9-2L2 8.4l2.8-2.8 2.7 1.5 2-.9L10 2Z',
'Collection':'M6 2h12a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4ZM5 17l5-6 4 4 3-3 3 5M16 7h.1'
};
const pink=new Set(['Comprehensive','Reserve income','Team','Activity','Bid','Stake income','My Team','Referral','Orders','My Bid','Quick Access','Common Functions']);
export default function ReferenceIcon({name}){const d=icons[name];if(!d)return null;const color=pink.has(name)?'#d94492':'#a34bc7';return <svg className="reference-vector" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{name==='Settings'?<g><path d="m10 2 4 0 1 3 2 1 3-1 2 3-2 2v3l2 2-2 3-3-1-2 1-1 3h-4l-1-3-2-1-3 1-2-3 2-2v-3L2 8l2-3 3 1 2-1 1-3Z"/><circle cx="12" cy="12" r="3.5"/></g>:<path d={d}/>}{name==='Community contributions'&&<path stroke="#e7a53c" fill="#f9df9c" strokeWidth=".8" d="m12 6 1 2 2 .3-1.5 1.5.3 2.2-1.8-1-1.8 1 .3-2.2L9 8.3l2-.3 1-2Z"/>}</svg>}
