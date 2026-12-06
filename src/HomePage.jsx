import React,{useState,useEffect,useRef} from 'react';
import Brand from './Brand.jsx';
import NftImage,{artworkTitle,useGeneratedArtwork} from './NftImage.jsx';
import './HomePage.css';

const fallbackPieces=[0,1,2,3,4,5].map((id,i)=>({id,name:'Noun #'+id,kind:['Collectibles','Cosmic','Art','Cosmic','Art','Collectibles'][i],creator:'Nouns DAO'}));
// Screenshot fixtures for local layout development only; never market data.
const localReference=import.meta.env.DEV && ['localhost','127.0.0.1','[::1]'].includes(window.location.hostname);
const referenceRank=[
 {name:'Pawloha',volume:'$3524.63M',change:'+0.11%',artIndex:0},
 {name:'FailedFutures',volume:'$1433.87M',change:'+0.28%',artIndex:4},
 {name:'RWP',volume:'$10003.47M',change:'+0.04%',artIndex:2},
 {name:'TLUI',volume:'$9688.84M',change:'+0.04%',artIndex:5},
 {name:'Becoming',volume:'$9463.67M',change:'+0.04%',artIndex:3}
];
const referenceAuctions=[{name:'Pawloha',bid:'24.98K',artIndex:0},{name:'ShadowCitizens',bid:'4.1K',artIndex:1}];
const referenceExplore=[{name:'Stake_059829',price:'747'},{name:'Stake_027968',price:'1.02K'},{name:'Stake_101337',price:'3.76K'},{name:'Stake_077618',price:'1.14K'}];
const categories=['All','Cosmic','Art','Collectibles'];
function Art({item}){return <NftImage key={item.id} id={item.id} generated={item.generated} artId={item.artId??item.id} className="market-art"/>;}
function Product({item,id,go,auction=false}){return <button className={'market-product '+(auction?'auction-tile':'detail-tile')} onClick={()=>go('Assets')}><div className="market-product-image"><Art item={item} id={id}/></div><div className="market-product-info"><strong>{item.name}</strong>{auction?<><small>{item.bid?"Highest Bid":"Collection preview"}</small><span className="auction-meta"><i className="market-usdt">₮</i> {item.bid||"—"} USDT</span></>:<span><i className="market-usdt">₮</i> {item.price||"—"} USDT</span>}</div></button>}
function RevealCards({children,className=''}){const ref=useRef(null);useEffect(()=>{const el=ref.current;if(!el||!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('market-revealed');observer.unobserve(entry.target);}}),{threshold:.12});Array.from(el.children).forEach((child,i)=>{child.classList.add('market-reveal');child.style.setProperty('--reveal-delay',Math.min(i,5)*55+'ms');observer.observe(child);});return ()=>observer.disconnect();},[children]);return <div ref={ref} className={className}>{children}</div>}
function AutoCarousel({label,children,featured=false}){
 const track=useRef(null);
 const interaction=useRef({down:false,x:0,left:0,dragged:false,until:0,direction:1});
 const count=React.Children.count(children);
 useEffect(()=>{
  const el=track.current;if(!el||!count)return;
  let frame,last=0,position=0,ready=false,previousWidth=0;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const tick=(now)=>{
   const period=el.children[count]?.offsetLeft-el.children[0]?.offsetLeft;
   const state=interaction.current;
   if(period>0){
    if(!ready||previousWidth!==period){position=ready?el.scrollLeft:period;el.scrollLeft=position;ready=true;previousWidth=period;}
    const dt=last?Math.min(now-last,40):0;
    if(state.down||now<state.until||reduced.matches||document.hidden){position=el.scrollLeft;}
    else{
     if(Math.abs(el.scrollLeft-position)>2)position=el.scrollLeft;
     position+=dt*(featured?.028:.038)*state.direction;
     while(position>=period*2)position-=period;
     while(position<period)position+=period;
     el.scrollLeft=position;
    }
   }
   last=now;frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);return ()=>cancelAnimationFrame(frame);
 },[count,featured]);
 const down=e=>{const s=interaction.current;s.down=true;s.x=e.clientX;s.left=track.current.scrollLeft;s.dragged=false;};
 const move=e=>{const s=interaction.current;if(!s.down||e.pointerType!=='mouse')return;const delta=e.clientX-s.x;if(Math.abs(delta)>5){s.dragged=true;e.currentTarget.setPointerCapture(e.pointerId);track.current.scrollLeft=s.left-delta;s.direction=delta>0?-1:1;}};
 const up=e=>{const s=interaction.current;if(!s.down)return;if(Math.abs(e.clientX-s.x)>8)s.direction=e.clientX>s.x?-1:1;s.down=false;s.until=performance.now()+900;if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);};
 const slides=React.Children.toArray(children);
 return <div className="market-carousel continuous-carousel" role="region" aria-label={label}><div ref={track} className={'market-scroll '+(featured?'market-feature-scroll':'market-auction-scroll')} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={e=>{if(e.pointerType==='mouse'&&!e.currentTarget.hasPointerCapture(e.pointerId))up(e)}} onWheel={()=>{interaction.current.until=performance.now()+900}} onClickCapture={e=>{if(interaction.current.dragged){e.preventDefault();e.stopPropagation();interaction.current.dragged=false;}}}>{[0,1,2].flatMap(copy=>slides.map((child,index)=>React.cloneElement(child,{key:copy+'-'+index,id:label+'-'+copy+'-'+index})))}</div></div>
}
export default function HomePage({go}){
 const [category,setCategory]=useState('All');
 const [expanded,setExpanded]=useState(false);
 const generated=useGeneratedArtwork();
 const pieces=fallbackPieces.map(p=>generated?{...p,name:artworkTitle(p.id),generated:true}:p);
 const explorePieces=generated?[6,7,8,9,0,1].map((id,i)=>({id,name:artworkTitle(id),kind:['Cosmic','Art','Art','Cosmic','Collectibles','Collectibles'][i],generated:true})):pieces;
 const featureMain=[10,11,2],featureSides=[[12,13,14],[15,16,17],[6,8,9]];
 const rankPieces=localReference?referenceRank.map(({artIndex,...row})=>({...pieces[artIndex],...row})):pieces.slice(0,5);
 const auctionPieces=localReference?referenceAuctions.map(({artIndex,...row})=>({...pieces[artIndex],...row})).concat(pieces.slice(2)):pieces;
 const displayExplore=localReference?explorePieces.map((p,i)=>({...p,...referenceExplore[i]})):explorePieces;
 const filtered=displayExplore.filter(p=>category==='All'||(category==='PolygonNFT'?false:category==='Collectibles'?p.kind==='Collectibles':p.kind===category));
 return <div className="market-home">
 <section className="market-hero"><span className="market-kicker">NOVA LOVE NFT / MARKETPLACE</span><h1>The NFT marketplace<br/><em>NovaLoveNFT</em></h1><p>Explore digital collectibles and marketplace features.</p>{generated?<div className="market-hero-art"><img src="/market-art/hero.webp" alt="Five illustrated collectible cards" decoding="async" draggable="false"/></div>:<div className="market-fan" aria-hidden="true">{pieces.slice(0,5).map((p,i)=><div key={p.name} style={{'--fan-index':i-2}}><Art item={p} id={'hero'+i}/></div>)}</div>}<button className="market-primary" onClick={()=>go('Assets')}>Explore collections <span>›</span></button></section>
 <section className="market-section market-intro"><h2>The Web3<br/>marketplace<br/>NovaLoveNFT</h2><div className="market-reference-features"><article><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="26" height="26" rx="10"/><path d="M9 23h15M10 20v-6h3v6m3 0V9h3v11m3 0v-9h3v9"/></svg><div><h3>Multi Incentives</h3><p>Explore trading and referral incentive concepts through the demonstration's points and community features. No monetary rewards are paid.</p></div></article><article><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="26" height="23" rx="3"/><path d="M7 20h6l6-8 4 3 6-9M22 6h7v7M7 24h12"/></svg><div><h3>Enhanced Trading</h3><p>Explore NFT collecting and trading tools in the marketplace preview. Automated trading and live transactions are not enabled.</p></div></article></div></section>
 <section className="market-section market-auction"><div className="market-heading"><h2>NovaLoveNFT Auction</h2></div><AutoCarousel label="NovaLoveNFT Auction">{auctionPieces.map((p,i)=><Product key={p.name} item={p} id={'auction'+i} go={go} auction/>)}</AutoCarousel><button className="market-more" onClick={()=>go('Assets')}>More Auctions <span>›</span></button></section>
 <section className="market-section"><h2>NovaLoveNFT<br/>Collections</h2><p className="market-sub">{localReference?"Last 24 Hours":`Illustrative order · ${generated?"AI artwork":"Nouns DAO"}`}</p><RevealCards className="market-rank">{rankPieces.map((p,i)=><button key={p.name} onClick={()=>go('Assets')}><span className="rank-number">{i+1}</span><span className="rank-thumb"><Art item={p} id={'rank'+i}/></span><span className="rank-title"><strong>{p.name}</strong><small><i>₮</i> {p.volume||"— USDT"}</small></span><span className="rank-change" style={p.change?{color:"#14845c"}:undefined}>{p.change||"—"}</span></button>)}</RevealCards><button className="market-more" onClick={()=>go('Assets')}>More <span>›</span></button></section>
 <section className="market-section"><h2>Featured Collections</h2><p className="market-sub market-creator"><span>✦</span> {generated?"Illustrative collection":"by Nouns DAO"}</p><AutoCarousel label="Featured Collections" featured>{(generated?['Shadow Guardians','Tropical Wanderers','Lunar Sanctuaries']:['Nouns · Selection 1','Nouns · Selection 2','Nouns · Selection 3']).map((name,j)=><button key={name} className="market-featured" onClick={()=>go('Assets')}><div className="market-feature-art"><div className="market-feature-main"><Art item={generated?{id:featureMain[j],generated:true}:pieces[j]} id={'featured-main'+j}/><span>Total 4 Items</span></div><div>{[1,2,3].map(i=><Art key={i} item={generated?{id:featureSides[j][i-1],generated:true}:pieces[(j+i)%pieces.length]} id={'featured'+j+'-'+i}/>)}</div></div><div className="market-feature-label"><strong>{name}</strong><span>View collection ›</span></div></button>)}</AutoCarousel><button className="market-more" onClick={()=>go('Assets')}>More Collections <span>›</span></button></section>
 <section className="market-section market-explore"><h2>Explore More</h2><div className="market-categories" role="group" aria-label="Filter sample artwork">{categories.map(x=><button key={x} aria-pressed={category===x} className={category===x?'selected':''} onClick={()=>{setCategory(x);setExpanded(false)}}>{x}</button>)}</div><RevealCards className="market-grid">{filtered.slice(0,expanded?6:4).map((p,i)=><Product key={p.name} item={p} id={'explore'+i} go={go}/>)}</RevealCards><button className="market-more" onClick={()=>filtered.length>4&&!expanded?setExpanded(true):go('Assets')}>More NFTs <span>›</span></button></section>
 <section className="market-cta"><span className="market-kicker">Start selling your NFTs</span><h2>Trade <em>and explore<br/>marketplace features</em></h2><p>Preview reservation and trading features. Real trading and rewards are not available.</p><button className="market-primary" onClick={()=>go('My')}>Explore account ›</button></section>
 <div className="market-ribbon" aria-hidden="true">NFT Power by NOVA ✦ NFT Power by NOVA ✦</div>
 <section className="market-footer"><Brand/><p>A demonstration of a digital collectible marketplace. Artwork: {generated?"AI-generated sample collectibles.":"Nouns DAO (CC0)."} Listings and activity are demonstration only.</p><div className="market-social" aria-label="Marketplace resources"><button onClick={()=>go('Tutorials')} aria-label="Help and documentation">?</button><button onClick={()=>go('Referral')} aria-label="Invite friends">↗</button><button onClick={()=>go('Investor Guide')} aria-label="Investor guide">▤</button></div><div className="market-footer-links">{[['Docs','Tutorials'],['Blog','Investor Guide'],['How to buy','Tutorials'],['Invite friends','Referral'],['Tutorials','Tutorials']].map(([label,target])=><button key={label} onClick={()=>go(target)}>{label}</button>)}</div><small>NovaLoveNFT · Marketplace preview{!generated&&<> · <a href="https://nouns.wtf/brand" target="_blank" rel="noreferrer">Artwork source and license</a></>}</small></section>
 </div>
}
