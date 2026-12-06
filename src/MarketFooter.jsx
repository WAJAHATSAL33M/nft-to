import React,{useState} from 'react';
import Brand from './Brand.jsx';

const channels=[
 ['Email','M2.5 5h19v14h-19z M3 6l9 7 9-7',false],
 ['X','M18.9 2H22l-6.8 7.8L23.2 22H17l-4.9-7.5L5.5 22H2.3l8.3-9.5L2.6 2H9l4.4 6.8L18.9 2zM17.8 20h1.7L8 3.9H6.2L17.8 20z',true],
 ['TikTok','M15.6 2h3.3c.3 2.1 1.6 3.6 3.6 4v3.4a10 10 0 0 1-3.6-1.2v7.1a6.5 6.5 0 1 1-6.6-6.5v3.4a3.1 3.1 0 1 0 3.3 3.1z',true],
 ['Discord','M19.7 5.1a18 18 0 0 0-4.4-1.4l-.6 1.2a16 16 0 0 0-5.4 0l-.6-1.2a18 18 0 0 0-4.4 1.4C1.5 9.3.7 13.4 1.1 17.4a18 18 0 0 0 5.4 2.8l1.2-2a11 11 0 0 1-1.8-.9l.4-.3a13 13 0 0 0 11.4 0l.4.3-1.8.9 1.2 2a18 18 0 0 0 5.4-2.8c.5-4.6-.8-8.6-3.2-12.3zM8.5 14.8c-1.1 0-1.9-1-1.9-2.2s.8-2.2 1.9-2.2 2 1 2 2.2-.9 2.2-2 2.2zm7 0c-1.1 0-2-1-2-2.2s.9-2.2 2-2.2 1.9 1 1.9 2.2-.8 2.2-1.9 2.2z',true],
 ['Telegram','M22 3L2 10.7l5 2 2 6.2 3-3 5.7 4.3L22 3zm-13 9.8 9-6-7.2 8-.6 2.8z',true],
 ['Facebook','M14.4 22v-9h3l.5-3.5h-3.5V7.2c0-1 .3-1.7 1.8-1.7H18V2.4a22 22 0 0 0-2.7-.2c-2.8 0-4.7 1.7-4.7 4.8v2.5H7.5V13h3.1v9z',true],
 ['Instagram','M7 2.7h10a4.3 4.3 0 0 1 4.3 4.3v10a4.3 4.3 0 0 1-4.3 4.3H7A4.3 4.3 0 0 1 2.7 17V7A4.3 4.3 0 0 1 7 2.7z M12 7.7a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6z M17.6 6.4h.1',false],
 ['YouTube','M22 7.2c-.2-1.5-1-2.3-2.5-2.5C17.7 4.4 14.7 4.3 12 4.3s-5.7.1-7.5.4C3 4.9 2.2 5.7 2 7.2a35 35 0 0 0 0 9.6c.2 1.5 1 2.3 2.5 2.5 1.8.3 4.8.4 7.5.4s5.7-.1 7.5-.4c1.5-.2 2.3-1 2.5-2.5a35 35 0 0 0 0-9.6zM10 8.4l6 3.6-6 3.6z',true]
];
export default function MarketFooter({go,generated,localReference}){
 const [message,setMessage]=useState('');
 return <footer className="market-footer market-footer-reference">
 <Brand/>
 <p className="footer-intro">Join our mailing list for the latest feature releases, NFT drops, and tips for navigating NovaLoveNFT.</p>
 <form className="footer-subscribe" onSubmit={e=>{e.preventDefault();setMessage('Mailing list is not connected yet.');}}><input type="email" aria-label="Email address" placeholder="Enter your email address" required autoComplete="email"/><button type="submit">SUBSCRIBE</button></form>
 {message&&<p className="footer-message" role="status">{message}</p>}
 <div className="market-social" aria-label="Social channels">{channels.map(([name,d,solid])=><button key={name} type="button" aria-label={name} title={name+' — not connected'} onClick={()=>setMessage(name+' channel is not connected yet.')}><svg viewBox="0 0 24 24" fill={solid?"currentColor":"none"} stroke={solid?"none":"currentColor"} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} fillRule="evenodd"/></svg></button>)}</div>
 <div className="market-footer-links">{[['Docs','Tutorials'],['Blog','Investor Guide'],['How to buy','Tutorials'],['Invite friends','Referral'],['Tutorials','Tutorials']].map(([label,target])=><button key={label} onClick={()=>go(target)}>{label}</button>)}</div>
 {!localReference&&<small className="footer-disclosure">NovaLoveNFT · Marketplace preview. Listings and activity are simulated. Artwork: {generated?'AI-generated sample collectibles.':<a href="https://nouns.wtf/brand" target="_blank" rel="noreferrer">Nouns DAO (CC0).</a>}</small>}
 </footer>
}
