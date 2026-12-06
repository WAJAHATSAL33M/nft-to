import React,{useState} from 'react';
import Brand from './Brand.jsx';
import ReferenceIcon from './ReferenceIcon.jsx';
import './HomePage.css';

const pieces=[
 {name:'Crystal Heart',kind:'Crystal',theme:'rose',mark:'heart',creator:'Nova Studio'},
 {name:'Lunar Orbit',kind:'Cosmic',theme:'violet',mark:'orbit',creator:'Nova Studio'},
 {name:'Golden Bloom',kind:'Art',theme:'gold',mark:'flower',creator:'Nova Studio'},
 {name:'Azure Dreams',kind:'Cosmic',theme:'blue',mark:'orbit',creator:'Nova Studio'},
 {name:'Love Mosaic',kind:'Art',theme:'rose',mark:'flower',creator:'Nova Studio'},
 {name:'Prism Vault',kind:'Crystal',theme:'blue',mark:'heart',creator:'Nova Studio'}
];
const categories=['All','Art','Crystal','Cosmic'];
const features=[
 ['Comprehensive','Discover digital collectibles','Browse sample collections and discover original digital artwork.'],
 ['Reserve income','Transparent experience','Explore demonstration features with clearly labeled sample data.'],
 ['Activity','Explore at your pace','Learn how marketplace tools work before making any decisions.']
];
function Art({item,id}){const colors={rose:['#ffe3f3','#bd46a8','#f564b7'],violet:['#e5ddff','#6941b8','#a48bf5'],gold:['#fff2d2','#c67c3c','#efb966'],blue:['#d9f6ff','#4479b7','#6dcfe9']}[item.theme];const g='market-art-'+id;return <svg className="market-art" viewBox="0 0 180 190" role="img" aria-label={item.name+' original illustration'}><defs><radialGradient id={g}><stop stopColor={colors[0]}/><stop offset="1" stopColor={colors[1]}/></radialGradient><linearGradient id={g+'b'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".4" stopColor={colors[2]}/><stop offset="1" stopColor={colors[1]}/></linearGradient></defs><rect width="180" height="190" fill={'url(#'+g+')'}/><circle cx="90" cy="88" r="65" fill="none" stroke="#fff" opacity=".6"/><circle cx="90" cy="88" r="54" fill="none" stroke="#fff" opacity=".4"/><path d="M12 145 168 35M14 39l150 106" stroke="#fff" opacity=".15"/>{item.mark==='heart'?<><path d="m90 33 49 28v55l-49 29-49-29V61Z" fill={'url(#'+g+'b)'} stroke="#fff" strokeWidth="2"/><path d="m41 61 49 28 49-28M90 89v56" stroke="#fff" fill="none" opacity=".8"/><path d="M90 114c-50-33-24-63 0-38 24-25 50 5 0 38Z" fill={colors[2]} stroke="#fff" strokeWidth="2"/></>:item.mark==='orbit'?<><circle cx="90" cy="90" r="42" fill={'url(#'+g+'b)'} stroke="#fff" strokeWidth="2"/><ellipse cx="90" cy="90" rx="70" ry="24" transform="rotate(-32 90 90)" fill="none" stroke="#fff" strokeWidth="5" opacity=".9"/><circle cx="133" cy="37" r="7" fill="#fff"/></>:<g fill={'url(#'+g+'b)'} stroke="#fff" strokeWidth="1.5">{Array.from({length:8},(_,i)=><ellipse key={i} cx="90" cy="57" rx="16" ry="30" transform={'rotate('+(i*45)+' 90 90)'}/>)}<circle cx="90" cy="90" r="18"/></g>}{[ [21,25],[151,19],[25,120],[155,145],[48,160] ].map(([x,y],i)=><path key={i} d={'M'+x+' '+(y-4)+'v8m-4-4h8'} stroke="#fff" strokeWidth="1.4" opacity=".9"/>)}<path d="M25 167h130" stroke="#fff" opacity=".5"/></svg>}
function Product({item,id,go}){return <button className="market-product" onClick={()=>go('Assets')}><Art item={item} id={id}/><div><strong>{item.name}</strong><span>{item.kind} · Preview</span></div></button>}
export default function HomePage({go}){
 const [category,setCategory]=useState('All');
 const [expanded,setExpanded]=useState(false);
 const filtered=pieces.filter(p=>category==='All'||p.kind===category);
 return <div className="market-home">
 <section className="market-hero"><span className="market-kicker">NOVA LOVE NFT / MARKETPLACE</span><h1>Discover a world of<br/><em>digital collectibles</em></h1><p>Explore art, collections and the possibilities of Web3 with NovaLoveNFT.</p><div className="market-fan" aria-hidden="true">{pieces.slice(0,5).map((p,i)=><div key={p.name} style={{'--fan-index':i-2}}><Art item={p} id={'hero'+i}/></div>)}</div><button className="market-primary" onClick={()=>go('Assets')}>Explore collections <span>›</span></button></section>
 <section className="market-section market-intro"><span className="market-kicker">DISCOVER NOVA LOVE</span><h2>Your gateway to the<br/>Web3 marketplace</h2><div className="market-mini-nav">{['Overview','Collections','Auction','Guide'].map((x,i)=><button key={x} onClick={()=>go(i===3?'Investor Guide':'Assets')}>{x}</button>)}</div><div className="market-features">{features.map(([icon,title,copy])=><div key={title}><ReferenceIcon name={icon}/><div><h3>{title}</h3><p>{copy}</p></div></div>)}</div></section>
 <section className="market-section market-auction"><div className="market-heading"><h2>NovaLoveNFT Auction</h2><span>Demo preview</span></div><div className="market-scroll">{pieces.slice(0,3).map((p,i)=><Product key={p.name} item={p} id={'auction'+i} go={go}/>)}</div><button className="market-more" onClick={()=>go('Assets')}>More Auctions <span>›</span></button></section>
 <section className="market-section"><span className="market-kicker">CURATED ARTWORK</span><h2>NovaLoveNFT<br/>Collections</h2><p className="market-sub">Discover our sample digital collections.</p><div className="market-grid">{pieces.slice(0,4).map((p,i)=><Product key={p.name} item={p} id={'collection'+i} go={go}/>)}</div><button className="market-more" onClick={()=>go('Assets')}>More <span>›</span></button></section>
 <section className="market-section"><h2>Featured Collections</h2><p className="market-sub">By Nova Studio</p><button className="market-featured" onClick={()=>go('Assets')}><div className="market-feature-art"><Art item={pieces[0]} id="featured-main"/><div>{pieces.slice(1,4).map((p,i)=><Art key={p.name} item={p} id={'featured'+i}/>)}</div></div><div className="market-feature-label"><strong>Crystal Universe</strong><span>View collection ›</span></div></button><button className="market-more" onClick={()=>go('Assets')}>More Collections <span>›</span></button></section>
 <section className="market-section market-explore"><h2>Explore More</h2><div className="market-categories" role="group" aria-label="Filter sample artwork">{categories.map(x=><button key={x} aria-pressed={category===x} className={category===x?'selected':''} onClick={()=>{setCategory(x);setExpanded(false)}}>{x}</button>)}</div><div className="market-grid">{filtered.slice(0,expanded?6:4).map((p,i)=><Product key={p.name} item={p} id={'explore'+i} go={go}/>)}</div><button className="market-more" onClick={()=>filtered.length>4&&!expanded?setExpanded(true):go('Assets')}>More NFTs <span>›</span></button></section>
 <section className="market-cta"><span className="market-kicker">YOUR CREATIVE JOURNEY</span><h2>Discover, collect and<br/><em>explore digital art</em></h2><p>Explore the NovaLoveNFT demonstration. No real purchases or rewards are processed.</p><button className="market-primary" onClick={()=>go('My')}>Explore your account ›</button></section>
 <div className="market-ribbon" aria-hidden="true">NOVA LOVE ✦ DIGITAL ART ✦ NOVA LOVE ✦</div>
 <section className="market-footer"><Brand/><p>A demonstration of a digital collectible marketplace. Artwork and activity shown are illustrative.</p><div>{['Tutorials','Investor Guide','Settings','My'].map(x=><button key={x} onClick={()=>go(x)}>{x}</button>)}</div><small>NovaLoveNFT · Demo marketplace</small></section>
 </div>
}
