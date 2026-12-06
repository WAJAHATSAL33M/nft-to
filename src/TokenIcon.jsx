import React from 'react';
import {BrandSymbol} from './Brand.jsx';

export function TokenIcon({currency='USDT',className=''}) {
 const nova=currency==='NOVA';
 return <span className={'token-icon '+(nova?'token-nova':'token-usdt')+' '+className} role="img" aria-label={currency}>
  {nova?<BrandSymbol/>:<svg viewBox="0 0 32 32" aria-hidden="true">
   <circle cx="16" cy="16" r="16" fill="#b0f2f3"/>
   <path d="M8 8h16v4h-6v13h-4V12H8z" fill="#17383d"/>
   <ellipse cx="16" cy="16" rx="10" ry="2.55" fill="#b0f2f3" stroke="#17383d" strokeWidth="1.65"/>
   <path d="M14 13h4v2.55h-4z" fill="#17383d"/>
  </svg>}
 </span>;
}
