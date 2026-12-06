import ReferenceIcon from './ReferenceIcon.jsx';
import {TokenIcon} from './TokenIcon.jsx';
import React,{useState} from 'react';
import {privateDesignPreview} from './previewMode.js';
import EmptyState from './EmptyState.jsx';
import './AssetsPage.css';

function WalletIcon({kind}){return <ReferenceIcon name={kind}/>;}
function Coin({nova=false}){return <TokenIcon currency={nova?'NOVA':'USDT'} className="aw-coin"/>}
function Balance({currency,total,earn,hidden,nova,liveTest=false}){const v=x=>hidden?'••••':liveTest||privateDesignPreview?x:'—';return <section className="aw-balance"><h2>Assets({currency})</h2><strong className="aw-total">{v(total)}</strong><div className="aw-metrics">{[['Total Earnings',earn],['Withdrawn','0'],['Undrawn','0']].map(([label,n])=><div key={label}><strong><Coin nova={nova}/> {v(n)}</strong><small>{label}</small></div>)}</div></section>}
export default function AssetsPage({go,hideBalance,history=[],collection,walletBalance=0}){
 const [help,setHelp]=useState(false),[expanded,setExpanded]=useState(false);
 const rows=history.filter(r=>['Deposit','Withdraw','Reward'].includes(r.type));
 return <section className="aw-page">
 <div className="aw-back"><button aria-label="Back to My" onClick={()=>go('My')}>‹</button><span>Assets</span><button className="aw-gallery" onClick={()=>go('NFT Gallery')}>NFTs ›</button></div>
 <div className="aw-summary"><Balance currency="USDT" total={walletBalance.toFixed(2)} earn="0" hidden={hideBalance} liveTest/><Balance currency="NOVA" total="0" earn="0" hidden={hideBalance} nova/></div>
 <section className="aw-addresses"><div className="aw-node-row"><div className="aw-node">Node 1</div><button onClick={()=>setHelp(v=>!v)} aria-expanded={help} aria-label="Wallet information">?</button></div>{help&&<p className="aw-help">Wallet addresses are unavailable until a verified wallet service is connected. Do not send funds to an unverified address.</p>}{['BEP-20','TRC-20','Solana'].map(network=><div className="aw-address" key={network}><span>USDT Deposit Address({network})</span><strong aria-label="No deposit address configured">••••••••••••••••••••••••••••••</strong></div>)}</section>
 <section className="aw-actions" aria-label="Wallet actions">{['Deposit','Withdraw','Settings'].map(kind=><button key={kind} onClick={()=>go(kind)}><span><WalletIcon kind={kind}/></span>{kind}</button>)}</section>
 <div className="aw-history-head"><h2>History</h2><button onClick={()=>{setExpanded(v=>!v)}} aria-expanded={expanded}>{expanded?'Recent':'All'} ›</button></div>
 <section className="aw-history">{false&&<article className="aw-history-row"><div><strong>Trial fund</strong><time>2026/12/06 00:55:23</time></div><div><b className="aw-positive">{hideBalance?'••••':'+150'}</b><span className="aw-status">Test · Success</span></div></article>}{(expanded?rows:rows.slice(0,3)).map((r,i)=><article key={i} className="aw-history-row"><div><strong>{hideBalance?r.type:r.text}</strong><time>{r.date}</time></div><span className="aw-status">Simulated</span></article>)}{!privateDesignPreview&&!rows.length&&<EmptyState/>}{expanded&&<button className="aw-record-link" onClick={()=>go('Records')}>View transaction records ›</button>}</section>
 {collection&&<section className="aw-collections"><div className="aw-history-head"><h2>All Collections</h2><button onClick={()=>go('NFT Gallery')}>View all ›</button></div>{collection}</section>}
 </section>
}
