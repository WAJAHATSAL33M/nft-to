import React,{useState} from 'react';
import Brand from './Brand.jsx';

import {HomeIcon} from './HomeArtwork.jsx';

const channels=['Email','X','TikTok','Discord','Telegram','Facebook','Instagram','YouTube'];

export default function MarketFooter({go}){
 const [message,setMessage]=useState('');
 return <footer className="market-footer market-footer-reference">
 <Brand/>
 <p className="footer-intro">Join our mailing list for the latest feature releases, NFT drops, and tips for navigating NovaLoveNFT.</p>
 <form className="footer-subscribe" onSubmit={e=>{e.preventDefault();setMessage('Mailing list is not connected yet.');}}><input type="email" aria-label="Email address" placeholder="Enter your email address" required autoComplete="email"/><button type="submit">SUBSCRIBE</button></form>
 {message&&<p className="footer-message" role="status">{message}</p>}
 <div className="market-social" aria-label="Social channels">{channels.map((name)=><button key={name} type="button" aria-label={name} title={name+' — not connected'} onClick={()=>setMessage(name+' channel is not connected yet.')}><HomeIcon name={name}/></button>)}</div>
 <div className="market-footer-links">{[['Docs','Tutorials'],['Blog','Investor Guide'],['How to buy','Tutorials'],['Invite friends','Referral'],['Tutorials','Tutorials']].map(([label,target])=><button key={label} onClick={()=>go(target)}>{label}</button>)}</div>
 <section id="market-downloads"><h2>Download</h2><div className="market-download-options">{['App Store','Google Play','APK'].map(label=><button key={label} onClick={()=>setMessage(label+' download is currently unavailable.')}><HomeIcon name="Download"/>{label}</button>)}</div></section>
 <p className="market-footer-credit">© {new Date().getFullYear()} NovaLoveNFT</p>
 </footer>
}
