import React,{useState} from 'react';
import Brand from './Brand.jsx';

const channels=[
 ['Email','M3 5h18v14H3z M3 6l9 7 9-7'],
 ['X','M5 4h4l10 16h-4z M19 4L5 20'],
 ['TikTok','M14 3v12a4 4 0 1 1-4-4 M14 3c1 4 3 5 6 5'],
 ['Discord','M6 7l3-2 1 2h4l1-2 3 2 3 10-5 2-1-3H9l-1 3-5-2z M9 12h.1 M15 12h.1'],
 ['Telegram','M3 11l18-7-4 16-5-5-3 3 1-6 8-5-11 6z'],
 ['Facebook','M14 21v-9h3l.5-4H14V6c0-2 1-2 4-2V1h-4c-4 0-5 3-5 6v1H6v4h3v9'],
 ['Instagram','M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M17.5 6.5h.1'],
 ['YouTube','M3 6q9-2 18 0v12q-9 2-18 0z M10 9l5 3-5 3z']
];
export default function MarketFooter({go,generated,localReference}){
 const [message,setMessage]=useState('');
 return <footer className="market-footer market-footer-reference">
 <Brand/>
 <p className="footer-intro">Join our mailing list for the latest feature releases, NFT drops, and tips for navigating NovaLoveNFT.</p>
 <form className="footer-subscribe" onSubmit={e=>{e.preventDefault();setMessage('Mailing list is not connected yet.');}}><input type="email" aria-label="Email address" placeholder="Enter your email address" required autoComplete="email"/><button type="submit">SUBSCRIBE</button></form>
 {message&&<p className="footer-message" role="status">{message}</p>}
 <div className="market-social" aria-label="Social channels">{channels.map(([name,d])=><button key={name} type="button" aria-label={name} title={name+' — not connected'} onClick={()=>setMessage(name+' channel is not connected yet.')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg></button>)}</div>
 <div className="market-footer-links">{[['Docs','Tutorials'],['Blog','Investor Guide'],['How to buy','Tutorials'],['Invite friends','Referral'],['Tutorials','Tutorials']].map(([label,target])=><button key={label} onClick={()=>go(target)}>{label}</button>)}</div>
 {!localReference&&<small className="footer-disclosure">NovaLoveNFT · Marketplace preview. Listings and activity are simulated. Artwork: {generated?'AI-generated sample collectibles.':<a href="https://nouns.wtf/brand" target="_blank" rel="noreferrer">Nouns DAO (CC0).</a>}</small>}
 </footer>
}
