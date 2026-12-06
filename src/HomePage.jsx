import {TokenIcon} from './TokenIcon.jsx';
import {HomeIcon} from './HomeArtwork.jsx';
import EmptyState from './EmptyState.jsx';
import {useLocale} from './Locale.jsx';
import React,{useState,useEffect,useRef} from 'react';
import MarketFooter from './MarketFooter.jsx';
import './HomePage.css';

const categories=['Stake','Polygon NFT','Art','Collectibles'];
const names=['Orchid Knight','Obsidian Courier','Rose Astronomer','Glass Diver','Lunar Cartographer','Rose Alchemist','Midnight Conductor','Coral Guardian','Crystal Aviator','Silver Timekeeper','Vault Keeper','Comet Skater'];
const displayPrices=[740,1020,1730,650,3760,1520,1140,3990,880,1280,2140,1690];
const displayBids=[132,505,245,186,320,412];
const collectionValues=[3520,1430,10000,9680,9460];
const pieces=names.map((name,id)=>({
 id,name,kind:categories[1+id%3],price:displayPrices[id],bid:displayBids[id],collectionValue:collectionValues[id]
}));
const formatAmount=value=>value==null?'—':new Intl.NumberFormat('en',{maximumFractionDigits:2}).format(value);

function Art({item}){
 return <img className="market-art" src={'/home-art/character-'+item.id+'.webp'} alt={item.name}
  width="360" height="360" loading="lazy" decoding="async" draggable="false"/>;
}
function Product({item,id,go,auction=false}){return <button className={'market-product '+(auction?'auction-tile':'detail-tile')} onClick={()=>go('NFT Gallery')}><div className="market-product-image"><Art item={item} id={id}/></div><div className="market-product-info"><strong>{item.name}</strong>{auction?<><small>{"Showcase bid"}</small><span className="auction-meta"><TokenIcon className="market-usdt"/> {formatAmount(item.bid)} USDT</span></>:<span><TokenIcon className="market-usdt"/> {formatAmount(item.price)} USDT</span>}</div></button>}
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
export default function HomePage({go,signedIn,unavailable}){
 const {t}=useLocale();
 const [category,setCategory]=useState('Stake');
 const [expanded,setExpanded]=useState(false);
 const featureMain=[0,1,2],featureSides=[[3,6,9],[4,7,10],[5,8,11]];
 const filtered=pieces.filter(p=>category==='Stake'||p.kind===category);
 return <div className="market-home nova-visual-home">
 <section className="market-hero"><h1>{t("The NFT marketplace")}<br/><em>NovaLoveNFT</em></h1><p>{t("Discover digital collectibles on NovaLoveNFT.")}</p><div className="market-hero-art"><img src="/home-art/hero.webp" alt="Five original Nova Love collectible cards" decoding="async" fetchPriority="high" draggable="false"/></div></section>
 <section className="market-section market-intro"><h2>{t("The Web3 marketplace")}<br/>NovaLoveNFT</h2><div className="market-reference-features"><div className="market-feature-hover"><article><HomeIcon name="Incentives"/><div><h3>{t("Multi Incentives")}</h3><p>{t("Explore collections and discover community activities.")}</p></div></article></div><div className="market-feature-hover"><article><HomeIcon name="Staking"/><div><h3>{t("Enhanced Staking")}</h3><p>{t("Find staking offers and manage your positions from one place.")}</p></div></article></div></div></section>
 <section className="market-section market-auction"><div className="market-heading"><h2>NovaLoveNFT<br/>{t("Auction")}</h2></div><AutoCarousel label="NovaLoveNFT Auction">{pieces.slice(0,6).map((p,i)=><Product key={p.name} item={p} id={'auction'+i} go={go} auction/>)}</AutoCarousel><button className="market-more" onClick={()=>go('NFT Gallery')}>{t("More Auctions")} <span>›</span></button></section>
 <section className="market-section market-directory"><h2>NovaLoveNFT<br/>{t("Collections")}</h2><p className="market-sub">{t("Collection directory")}</p><RevealCards className="market-rank">{pieces.slice(0,5).map((p,i)=><button key={p.name} onClick={()=>go('NFT Gallery')}><span className="rank-number">{i+1}</span><span className="rank-thumb"><Art item={p} id={'rank'+i}/></span><span className="rank-title"><strong>{p.name}</strong><small><TokenIcon className="market-usdt"/> {formatAmount(p.collectionValue)} USDT</small></span></button>)}</RevealCards><button className="market-more" onClick={()=>go('NFT Gallery')}>{t("More")} <span>›</span></button></section>
 <section className="market-section market-feature-section"><h2>{t("Featured Collections")}</h2><p className="market-sub market-creator"><span>✦</span> NovaLoveNFT</p><AutoCarousel label="Featured Collections" featured>{['Rose Mechanica','Obsidian Hours','Lunar Gallery'].map((name,j)=><button key={name} className="market-featured" onClick={()=>go('NFT Gallery')}><div className="market-feature-art"><div className="market-feature-main"><Art item={pieces[featureMain[j]]} id={'featured-main'+j}/><span>Total 4 Items</span></div><div>{[1,2,3].map(i=><Art key={i} item={pieces[featureSides[j][i-1]]} id={'featured'+j+'-'+i}/>)}</div></div><div className="market-feature-label"><strong>{name}</strong><span>View collection ›</span></div></button>)}</AutoCarousel><button className="market-more" onClick={()=>go('NFT Gallery')}>{t("More Collections")} <span>›</span></button></section>
 <section className="market-section market-explore"><h2>{t("Explore More")}</h2><div className="market-categories" role="group" aria-label="Filter artwork">{categories.map(x=><button key={x} aria-pressed={category===x} className={category===x?'selected':''} onClick={()=>{setCategory(x);setExpanded(false)}}>{t(x)}</button>)}</div>{filtered.length===0?<EmptyState/>:<RevealCards className="market-grid">{filtered.slice(0,expanded?filtered.length:8).map((p,i)=><Product key={p.name} item={p} id={'explore'+i} go={go}/>)}</RevealCards>}<button className="market-more" onClick={()=>filtered.length>8&&!expanded?setExpanded(true):go('NFT Gallery')}>{t("More NFTs")} <span>›</span></button></section>
 <section className="market-cta">
  <p className="market-cta-kicker">Discover Nova Love NFTs</p>
  <h2>Explore <em>and collect<br/>original artwork</em></h2>
  <p>Browse character collections and discover new favorites.</p>
  <button className="market-primary" onClick={()=>go(signedIn?'My':'Sign up')}>{t(signedIn?'My':'Sign up')}</button>

 </section>
 <div className="market-ribbon" aria-hidden="true">NFT Power by NOVA ✦ NFT Power by NOVA ✦</div>
 <MarketFooter go={go} unavailable={unavailable}/>
 </div>
}
