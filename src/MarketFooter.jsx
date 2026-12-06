import React from 'react';
import Brand from './Brand.jsx';

import {HomeIcon} from './HomeArtwork.jsx';

const channels=['Email','X','TikTok','Discord','Telegram','Facebook','Instagram','YouTube'];

export default function MarketFooter({go,unavailable}){
 return <footer className="market-footer market-footer-reference">
 <Brand/>
 <p className="footer-intro">Join our mailing list for the latest feature releases, NFT drops, and tips for navigating NovaLoveNFT.</p>
 <form className="footer-subscribe" onSubmit={e=>{e.preventDefault();unavailable();}}><input type="email" aria-label="Email address" placeholder="Enter your email address" required autoComplete="email"/><button type="submit">SUBSCRIBE</button></form>
 <div className="market-social" aria-label="Social channels">{channels.map((name)=><button key={name} type="button" aria-label={name} title={name+' — not connected'} onClick={unavailable}><HomeIcon name={name}/></button>)}</div>
 <div className="market-footer-links">{[['Docs','Tutorials'],['Blog','Investor Guide'],['How to buy','Tutorials'],['Invite friends','Referral'],['Tutorials','Tutorials']].map(([label,target])=><button key={label} onClick={()=>go(target)}>{label}</button>)}</div>
 <section id="market-downloads"><h2>Download</h2><div className="market-download-options">{['App Store','Google Play','APK'].map(label=><button key={label} onClick={unavailable}><HomeIcon name="Download"/>{label}</button>)}</div></section>
 <p className="market-footer-credit">© {new Date().getFullYear()} NovaLoveNFT</p>
 </footer>
}
