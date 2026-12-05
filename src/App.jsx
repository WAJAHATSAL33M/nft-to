import React,{useEffect,useState} from 'react';
import Brand from './Brand.jsx';
import EarnPage from './EarnPage.jsx';

const NAV=['Home','Earn','Stake','Assets','My'];
const ART=[
 {id:'rwp-002216',name:'RWP_002216',price:'31.38',symbol:'🏛️'},
 {id:'rwp-013991',name:'RWP_013991',price:'144.76',symbol:'🪐'},
 {id:'rwp-025352',name:'RWP_025352',price:'70.52',symbol:'🏺'},
 {id:'rwp-013496',name:'RWP_013496',price:'59.34',symbol:'💎'}
];
const PIECES=[
 {name:'Nova Galaxy',price:'213',symbol:'🪐'}, {name:'Crystal World',price:'203',symbol:'🔮'},
 {name:'Future City',price:'203',symbol:'🏙️'}, {name:'Starlight',price:'203',symbol:'✨'}
];
const demoWarning='This is a preview only. No real funds, NFTs, identity checks or ad rewards are processed.';
function Logo({large=false,badge=false}){
 const uid=large?'large':'small';
 return <div className={large?'logo-large':'logo-small'} aria-label="Nova Love NFT">
 <svg viewBox="0 0 115 112" className="logo-cube" role="img" aria-label="NOVA LOVE cube logo">
 <defs><linearGradient id={'rainbow-'+uid} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffe995"/><stop offset=".26" stopColor="#ff8ee6"/><stop offset=".53" stopColor="#75efff"/><stop offset=".78" stopColor="#a27cff"/><stop offset="1" stopColor="#ffb6df"/></linearGradient></defs>
 <path d="M56 3 108 31 108 84 56 110 5 84 5 31Z" fill={'url(#rainbow-'+uid+')'} stroke="#e8e1ff" strokeWidth="2"/>
 <path d="M56 54 5 31 56 3 108 31Z" fill="#fff" fillOpacity=".14" stroke="#fff" strokeOpacity=".65"/>
 <path d="M56 54V110L108 84V31Z" fill="#0a0921" fillOpacity=".8" stroke="#e0c7ff" strokeWidth="1.5"/>
 <path d="M56 54 5 31V84L56 110Z" fill="#28d2ff" fillOpacity=".2" stroke="#eee" strokeOpacity=".8"/>
 <circle cx="29" cy="69" r="20" fill="#ffdb27" stroke="#08060e" strokeWidth="3"/><ellipse cx="23" cy="64" rx="2.6" ry="4.5" fill="#050505"/><ellipse cx="35" cy="64" rx="2.6" ry="4.5" fill="#050505"/><path d="M19 74Q29 88 40 73" fill="none" stroke="#0a0a0a" strokeWidth="3.4" strokeLinecap="round"/>
 <text x="60" y="81" fontSize="33" fontFamily="Arial Black,Arial" fontWeight="900" fill={'url(#rainbow-'+uid+')'} stroke="#fff" strokeWidth=".45">NL</text>
 <text x="10" y="49" fill="#ffe01c" fontSize="17">✦</text>
 </svg>
 <div className="brand-words"><strong>NOVA LOVE</strong>{(badge||large)&&<em>NFT</em>}</div>
 </div>;
}
function Icon({name}){const paths={Eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',EyeOff:'M3 3l18 18M10 5h2c6 0 10 7 10 7a18 18 0 0 1-4 4M6 6a18 18 0 0 0-4 6s4 7 10 7h2',Crown:'M2 6l5 5 5-8 5 8 5-5-3 13H5z',Gem:'M3 8l4-5h10l4 5-9 13zM3 8h18M7 3l5 18 5-18',"Community enthusiasts":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-4M16 3a4 4 0 0 1 0 8","Community contributions":"M8 3h8v7a4 4 0 0 1-8 0zM8 5H3v3a4 4 0 0 0 5 4M16 5h5v3a4 4 0 0 1-5 4M12 14v6M8 21h8","Community orders":"M5 5h14v17H5zM9 3h6v4H9zM8 11h8M8 15h8M8 19h5","Referral":"M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6M9 10l6-4M9 14l6 4","My Bid":"M5 3l9 9-4 4-9-9zM12 14l8 8M13 4l7 7M2 22h10","Details":"M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h8","Deposit":"M3 5h18v16H3zM12 2v12m-4-4 4 4 4-4","Withdraw":"M3 9v12h18V9M12 15V2m-4 4 4-4 4 4","Tutorials":"M2 8l10-5 10 5-10 5zM6 10v7c4 3 8 3 12 0v-7M22 8v9","Settings":"M9 2h6l1 4 4 1 2 5-3 3v4l-5 3-3-2-4 1-4-4 1-4-2-3 3-5 4 1zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8","Mint":"M12 2l9 5v10l-9 5-9-5V7zM12 7v10M7 12h10","Collection":"M3 3h18v18H3zM3 17l6-6 4 4 3-3 5 5M16 7h.01","Orders":"M2 3h3l3 13h11l3-9H6M9 21h.01M18 21h.01","Quick Access":"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z","Common Functions":"M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",Comprehensive:'M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5',Reserve:'M12 2 3 6v7c0 5 9 9 9 9s9-4 9-9V6zM8 12l3 3 5-6',Team:'M8 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM1 22v-4a7 7 0 0 1 14 0v4M17 3a4 4 0 0 1 0 8M18 14a6 6 0 0 1 5 6v2',Activity:'M13 2 3 14h8l-1 8 11-13h-9z',Bid:'M5 3l9 9-4 4-9-9zM12 14l8 8M13 4l7 7M2 22h10',Home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z',Earn:'M3 6c0-4 18-4 18 0s-18 4-18 0m0 0v5c0 4 18 4 18 0V6M3 11v5c0 4 18 4 18 0v-5',Stake:'M12 2 22 7v10l-10 5L2 17V7zM2 7l10 5 10-5M12 12v10',Assets:'M3 5h16v15H3zM19 10h3v6h-7v-6z',My:'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 22v-3a8 8 0 0 1 16 0v3',Bell:'M5 17h14l-2-4V8a5 5 0 0 0-10 0v5zM10 21h4',Menu:'M3 5h18M3 12h18M3 19h18'};return <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]||paths.Assets}/></svg>}
function Header({go,notify}){const [languages,setLanguages]=useState(false);return <header className="topbar">
 <button className="brand-button" onClick={()=>go('Home')} aria-label="Go to home"><Brand/></button>
 <div className="top-actions"><button onClick={()=>notify('No new notifications')} aria-label="Notifications"><Icon name="Bell"/><i/></button><button onClick={()=>setLanguages(v=>!v)} aria-label="Language" aria-expanded={languages}><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg></button><button onClick={()=>go('Menu')} aria-label="Open menu"><Icon name="Menu"/></button></div>
 {languages&&<div className="language-menu"><strong>Language</strong><button onClick={()=>{setLanguages(false);notify('English selected')}}>English ✓</button><p>Other translations are not available yet.</p></div>}</header>}
function Tabs({items,value,onChange}){return <div className="tabs">{items.map(item=><button key={item} className={value===item?'active':''} onClick={()=>onChange(item)}>{item}</button>)}</div>}
function Action({children,onClick,outline=false}){return <button className={outline?'outline-btn':'gradient-btn'} onClick={onClick}>{children}</button>}
function PageTitle({name,back}){return <div className="page-title"><button aria-label="Go back" onClick={back}>‹</button><b>{name}</b></div>}
function Tether(){return <span className="tether-mark" aria-label="USDT"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="white" d="M4 4h16v3h-6v3h-4V7H4zM10 12h4v9h-4z"/><ellipse cx="12" cy="11" rx="10" ry="2.5" fill="none" stroke="white" strokeWidth="1.5"/></svg></span>}
function Card({children,className=''}){return <section className={'panel '+className}>{children}</section>}
function Empty({label='No information'}){return <div className="empty"><div className="empty-illustration">▱</div><span>{label}</span></div>}
function Metric({name,value}){return <div className="metric"><span>{name}</span><b>{value}</b></div>}
function NftCard({item,onSelect}){return <article className="nft-card"><div className="nft-image">{item.symbol}</div><div className="nft-info"><strong>{item.name}</strong><div className="between"><span className="coin">◉ {item.price}</span><span className="muted">↗ 3.18</span></div><Action onClick={()=>onSelect(item)}>Details</Action></div></article>}
function TextInput({label,type='text',placeholder='',value,onChange}){return <label className="field">{label}<input type={type} placeholder={placeholder||label} value={value} onChange={e=>onChange(e.target.value)}/></label>}
function Dropdown({label,value,onChange,options}){return <label className="field">{label}<select value={value} onChange={e=>onChange(e.target.value)}>{options.map(x=><option key={x} value={x}>{x}</option>)}</select></label>}
function LinkRow({name,onClick,detail='›'}){return <button className="link-row" onClick={onClick}><span>{name}</span><span>{detail}</span></button>}
function Footer(){return <footer>Nova Love NFT · Demonstration interface · Not a live financial service</footer>}

export default function App(){
 const [page,setPage]=useState('Home');
 const [hideBalance,setHideBalance]=useState(()=>localStorage.getItem('nova-hide-balance')==='true');
 useEffect(()=>{localStorage.setItem('nova-hide-balance',String(hideBalance))},[hideBalance]);
 const [history,setHistory]=useState([]);
 const [points,setPoints]=useState(0);
 const [displayName,setDisplayName]=useState('Nova Guest');
 const [busy,setBusy]=useState(false);
 const [session]=useState(()=>{let id=sessionStorage.getItem('nova-demo');if(!id){id=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');sessionStorage.setItem('nova-demo',id)}return id});
 function applyState(x){setHistory(x.records||[]);setPoints(x.points||0);setCheckIn(x.lastCheckIn===new Date().toISOString().slice(0,10));setDisplayName(x.profile?.name||'Nova Guest')}
 async function demoApi(path,body){if(busy)return;setBusy(true);try{const r=await fetch('/api/demo/'+path,{method:'POST',headers:{'Content-Type':'application/json','x-demo-session':session},body:JSON.stringify(body)});const x=await r.json();if(!r.ok)throw Error(x.error||'Request failed');applyState(x);notify('Saved in demo session. No real transaction occurred.')}catch(e){notify(e.message||'Demo server unavailable')}finally{setBusy(false)}}
 useEffect(()=>{fetch('/api/demo/state',{headers:{'x-demo-session':session}}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(applyState).catch(()=>{})},[session]);
 const [toast,setToast]=useState('');
 const [stakeTab,setStakeTab]=useState("Today's");
 const [earnTab,setEarnTab]=useState('Growth Finance');
 const [earnSub,setEarnSub]=useState('Earn');
 const [financeDetail,setFinanceDetail]=useState(null);
 const [assetTab,setAssetTab]=useState('NFT');
 const [verifyTab,setVerifyTab]=useState('Mission');
 const [reserveAmount,setReserveAmount]=useState(50);
 const [network,setNetwork]=useState('USDT-TRON');
 const [form,setForm]=useState({address:'',amount:'',code:'',name:'',email:'',phone:'',password:'',password2:'',country:'Pakistan',gender:'Select Gender',birthday:''});
 const [checkIn,setCheckIn]=useState(false);
 const [range,setRange]=useState('All');
 const [config,setConfig]=useState({ads:{enabled:false},reservation:{min:50,max:150}});
 useEffect(()=>{fetch('/api/config').then(r=>r.ok?r.json():null).then(x=>{if(x?.mode==='demo')setConfig(x)}).catch(()=>{})},[]);
 useEffect(()=>{if(!toast)return;const timer=setTimeout(()=>setToast(''),3200);return()=>clearTimeout(timer)},[toast]);
 function notify(msg){setToast(msg)}
 function go(name){setPage(name);window.scrollTo({top:0,behavior:'instant'})}
 function update(name,value){setForm(v=>({...v,[name]:value}))}
 function record(text){setHistory(v=>[{text,date:new Date().toLocaleDateString()},...v]);notify('Saved locally as a demo. No transaction occurred.')}
 function demo(){notify(demoWarning)}
 function field(name,label,type='text',placeholder){return <TextInput label={label} type={type} placeholder={placeholder} value={form[name]} onChange={v=>update(name,v)}/>}
 const nameUpper=page.toUpperCase();
 const financialPages=['Deposit','Withdraw','Subscribe','Security','Change Password','Profile'];
 function listCards(items){return <div className="nft-grid">{items.map((item,i)=><NftCard key={item.name+i} item={item} onSelect={it=>notify(it.name+' — sample NFT; marketplace not connected')}/>)}</div>}
 function reserveContent(){return <><div className="premium-hero"><span>NOVA LOVE · RESERVE</span><h2>Reserve your collection</h2><p>Preview reservation options</p><div className="premium-orb">✧</div></div><Card className="reservation-card"><div className="between"><span className="level">LV 0</span><strong className="coin"><Tether/> {config.reservation?.min||50} – {config.reservation?.max||150}</strong></div></Card><div className="gradient-strip">Next Round &nbsp; <b>Not scheduled</b></div><Card className="reserve-selector"><h4>Reservation Range</h4><div className="between"><span>Reservation amount</span><strong className="coin"><Tether/> {reserveAmount}</strong></div><input type="range" min={config.reservation?.min||50} max={config.reservation?.max||150} step="10" value={reserveAmount} onChange={e=>setReserveAmount(+e.target.value)}/><div className="between range-labels"><span><Tether/> {config.reservation?.min||50}</span><span><Tether/> {config.reservation?.max||150}</span></div><Action onClick={()=>demoApi('reserve',{amount:reserveAmount})}>Confirm (demo)</Action><p className="muted small">No balance is deducted. Production reservations require backend validation.</p></Card></>}
 function home(){
 const icons={'Home':'⌂','Earn':'▤','Stake':'◇','Assets':'▣','My':'♙'};
 const shortcuts=(items)=><div className="pink-shortcuts">{items.map(([icon,label,target])=><button key={label} onClick={()=>target?go(target):demo()}><span className="shortcut-icon"><Icon name={label}/></span><span className="shortcut-label">{label}</span></button>)}</div>;
 const stats=(items)=><div className="pink-stats">{items.map(([value,label])=><div key={label}><b>{value}</b><span>{label}</span></div>)}</div>;
 const money=(value)=>hideBalance?'••••':value;
 return <div className="pink-home home-v2">
 <section className="home-profile-card"><div className="home-greeting"><div className="home-avatar"><Icon name="My"/></div><div className="home-greeting-text"><small>Welcome to NovaLoveNFT</small><h2>{displayName}</h2><span>Demo account</span></div><button className="home-profile-link refined-settings" aria-label="Account settings" onClick={()=>go('Settings')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 6h14M5 12h14M5 18h14"/><circle cx="9" cy="6" r="2.2" fill="#fff7fc"/><circle cx="15" cy="12" r="2.2" fill="#fff7fc"/><circle cx="10" cy="18" r="2.2" fill="#fff7fc"/></svg></button></div>
 <div className="home-status-grid"><button onClick={()=>go('My')} className="home-status level-status"><span className="status-icon"><Icon name="Crown"/></span><span><small>Membership</small><strong>Level 0</strong></span><b aria-hidden="true">›</b></button><button onClick={()=>go('Verify')} className="home-status points-status"><span className="status-icon"><Icon name="Gem"/></span><span><small>Reward points</small><strong>{points}</strong></span><b aria-hidden="true">›</b></button></div></section>
 <section className="home-wallet-v2"><div className="between"><span className="wallet-kicker"><Icon name="Assets"/> My wallet</span><button className="privacy-toggle" aria-label={hideBalance?'Show balances':'Hide balances'} aria-pressed={hideBalance} onClick={()=>setHideBalance(v=>!v)}><Icon name={hideBalance?'EyeOff':'Eye'}/></button></div><div className="wallet-balances"><div><small>USDT balance</small><h2><Tether/>{money('0.00')}</h2></div><div><small>NOVA balance</small><h2><span className="nova-currency"><Icon name="Gem"/></span>{money('0.00')}</h2></div></div><div className="home-wallet-actions"><button onClick={()=>go('Deposit')}><Icon name="Deposit"/> Deposit</button><button onClick={()=>go('Withdraw')}><Icon name="Withdraw"/> Withdraw</button></div><small className="wallet-demo">Demo balances · No real funds</small></section>
 <section className="pink-card income-card home-income-v2"><h3><em><Icon name="Earn"/></em> Income overview <button onClick={()=>go('Details')}>Details ›</button></h3><div className="income-highlight"><div><small>Daily income</small><strong><Tether/>{money('0.00')}</strong></div><div><small>Total income</small><strong><Tether/>{money('0.00')}</strong></div></div><div className="income-line income-head"><span>Category</span><span>Daily</span><span>Total</span></div>{['Comprehensive','Reserve','Team','Activity','Bid','Stake'].map(n=><div className="income-line" key={n}><span><em><Icon name={n}/></em>{n}</span><b><Tether/>{money('0.00')}</b><b><Tether/>{money('0.00')}</b></div>)}</section>
 <section className="pink-card team-summary home-team-v2"><h3><em><Icon name="Team"/></em> My Team <button onClick={()=>go('My Team')}>View team ›</button></h3><div className="team-highlight"><div><small>Community rewards</small><strong><Tether/>{money('0.00')}</strong></div><button onClick={()=>go('Referral')}><Icon name="Referral"/> Invite</button></div>{stats([['0','Valid members'],['0','A enthusiasts'],['0','B+C enthusiasts']])}{shortcuts([['','Community enthusiasts','My Team'],['','Community contributions','My Team'],['','Community orders','Orders'],['','Referral','Referral']])}</section>
 <section className="pink-card home-checkin"><div className="between"><div><h3>Daily check-in</h3><p>{checkIn?'You have checked in today.':'Explore your daily mission.'}</p></div><button onClick={()=>go('Check-in Task')} className="checkin-link">{checkIn?'View':'Check in'} ›</button></div></section>
 <section className="pink-card"><h3><em><Icon name="Orders"/></em> My Orders <button onClick={()=>go('Orders')}>Check Orders ›</button></h3>{stats([['0','Orders'],['0','Processing'],['0','Bought'],['0','Sold']])}{shortcuts([['⚒','My Bid','My Bid'],['▤','Details','Details'],['▣','Deposit','Deposit'],['⇧','Withdraw','Withdraw']])}</section>
 <section className="pink-card"><h3><em><Icon name="Quick Access"/></em> Quick Access <button onClick={()=>go('Menu')}>Quick Access ›</button></h3>{shortcuts([['▣','Assets','Assets'],['▤','Earn','Earn'],['⟳','Reserve','Reserve'],['◇','Stake','Stake']])}</section>
 <section className="pink-card"><h3><em><Icon name="Common Functions"/></em> Common Functions</h3>{shortcuts([['♧','Tutorials','Tutorials'],['⚙','Settings','Settings'],['⚒','Mint'],['▧','Collection','Assets']])}</section></div>;
 }
 function stake(){return <><div className="premium-hero"><span>NOVA LOVE · STAKE</span><h2>Staking overview</h2><p>Demo only · No live staking</p><div className="premium-orb">◇</div></div><div className="metrics">{[['Today Earnings','0'],['Cumulative Income','0'],['Team Benefits','0'],['Reservation range','50 – 150'],['Wallet Balance','150'],['Balance for Reservation','100']].map(([n,v])=><Metric key={n} name={n} value={v}/>)}</div><Tabs items={["Today's",'Reserve','Collection']} value={stakeTab} onChange={setStakeTab}/>
 {stakeTab==='Reserve'?reserveContent():stakeTab==='Collection'?listCards(PIECES):<Card><div className="between"><span className="muted">Draw date: not scheduled</span><span className="coin">Preview</span></div><p className="muted">Order No.: DEMO-0001</p><div className="between"><b>Nova Collection</b><Action outline onClick={()=>go('Assets')}>View</Action></div></Card>}</>}
 function earn(){return <EarnPage go={go} hideBalance={hideBalance} history={history}/>}
 function assets(){return <><Tabs items={['NFT','Art','Collectibles']} value={assetTab} onChange={setAssetTab}/><h3 className="subheading">{assetTab==='NFT'?'NFT Collection':assetTab+' Collection'}</h3>{listCards(assetTab==='NFT'?ART:PIECES)}</>}
 function verify(){return <><Tabs items={['Mission','Points Store','Share & Win']} value={verifyTab} onChange={setVerifyTab}/>{verifyTab==='Mission'?<><Card><div className="between"><b>Daily Check-in</b><span className="coin">◉ {checkIn?1:0}</span></div><p className="muted">Daily check-in progress</p><div className="progress"><i style={{width:checkIn?'14%':'0%'}}/></div><Action onClick={()=>go('Check-in Task')}>Check-in Task</Action></Card>{['Login','Grade A Team Login','Grade B Team Login','Grade C Team Login'].map(x=><LinkRow key={x} name={x} onClick={demo} detail="Forward ›"/>)}</>:verifyTab==='Points Store'?<Card><b>Points Lottery</b><p className="muted">Rewards are disabled until eligibility and payout verification are implemented.</p><Action onClick={demo}>Redeem (demo)</Action></Card>:['Facebook','Instagram','Threads','TikTok','YouTube'].map(x=><LinkRow key={x} name={x} onClick={demo} detail="Join ›"/>)}</>}
 function my(){return <><div className="premium-hero account-hero"><div className="profile-head"><div className="avatar">✦</div><div><b>{displayName}</b><div className="pills"><span>Level 0</span><span>{points} Points</span></div></div></div><p>Account overview · Demo</p></div><Card className="account-wallet"><h3>My Wallet</h3><span className="muted">USDT balance</span><h2>0.00 USDT</h2><div className="between"><span>NOVA balance</span><b>0.00</b></div><div className="wallet-actions"><Action onClick={()=>go('Deposit')}>Deposit</Action><Action outline onClick={()=>go('Withdraw')}>Withdraw</Action></div></Card><div className="metrics"><Metric name="Total earnings" value="0"/><Metric name="Points" value={points}/><Metric name="Orders" value="0"/></div><Card><h3>Account services</h3>{[['Transaction Record','Records'],['My Assets','Assets'],['Rewards & Missions','Verify'],['User Settings','Settings'],['Security','Security']].map(([n,p])=><LinkRow key={p} name={n} onClick={()=>go(p)}/>)}</Card></>}
 function serviceHero(title,description,icon){return <div className="premium-hero service-hero"><span>NOVA LOVE · ACCOUNT</span><h2>{title}</h2><p>{description}</p><div className="premium-orb"><Icon name={icon}/></div></div>}
 function activityRows(items){return items.length?<Card>{items.map((x,i)=><div className="record" key={i}><span>{x.text}</span><small>{x.date}</small></div>)}</Card>:<Card><Empty label="No records yet"/></Card>}
 function inner(){switch(page){
 case 'Home':return home();
 case 'Stake':return stake();
 case 'Reserve':return reserveContent();
 case 'Earn':return earn();
 case 'Assets':return assets();
 case 'Verify':return verify();
 case 'My':return my();
 case 'Deposit':return <>{serviceHero('Deposit USDT','Wallet connection required','Assets')}<Card className="service-form"><Dropdown label="Deposit Chain" value={network} onChange={setNetwork} options={['USDT-TRON','USDT-BEP-20']}/><h3>Deposit information</h3><div className="security-warning">Demo wallet: no deposit address or QR code is active. Do not send money.</div><div className="qr-disabled">WALLET NOT CONNECTED</div><Action onClick={demo}>Deposit unavailable</Action></Card></>;
 case 'Withdraw':return <>{serviceHero('Withdraw USDT','Secure transfer preview','Assets')}<Card className="service-form"><Dropdown label="Chain Transfer" value={network} onChange={setNetwork} options={['USDT-TRON','USDT-BEP-20']}/>{field('address','Withdraw Address')}{field('amount','Amount','number')}<Card><div className="between"><span>Available Balance</span><span>Demo only</span></div><p className="muted">Withdrawal minimum and fees are not configured.</p></Card>{field('code','Email Verification Code')}<Action onClick={demo}>Withdraw (demo)</Action></Card></>;
 case 'Settings':return <>{serviceHero('Account settings','Manage your profile and preferences','My')}<div className="profile-head"><div className="avatar">✦</div><b>Nova Guest</b></div><LinkRow name="User Settings" onClick={()=>go('Profile')}/><LinkRow name="Change Password" onClick={()=>go('Change Password')}/><LinkRow name="Google Verification" onClick={()=>go('Security')}/><LinkRow name="Team invitation" onClick={()=>go("Referral")}/><LinkRow name="Help & tutorials" onClick={()=>go("Tutorials")}/><LinkRow name="Transaction history" onClick={()=>go("Details")}/><Action onClick={()=>notify('No user is signed in to this demo')}>Log out</Action></>;
 case 'Profile':return <><Dropdown label="Nationality" value={form.country} onChange={v=>update('country',v)} options={['Pakistan','Other']}/>{field('name','User Name')}{field('phone','Phone','tel')}{field('email','Email','email')}<Dropdown label="Gender" value={form.gender} onChange={v=>update('gender',v)} options={['Select Gender','Female','Male','Prefer not to say']}/>{field('birthday','Birthday','date')}<Action onClick={()=>demoApi('profile',{name:form.name})}>Save (demo)</Action></>;
 case 'Change Password':return <>{field('password','Old Password','password')}{field('password2','New Password','password')}{field('code','Email Verification Code')}<Action onClick={demo}>Confirm (demo)</Action></>;
 case 'Security':return <><Card><h3>Google Verification</h3><div className="security-warning">Server-generated, account-bound authenticator secrets are not connected in this demo.</div></Card>{field('code','Authenticator Code')}<Action onClick={demo}>Confirm (demo)</Action></>;
 case 'Subscribe':return <><div className="finance-art">💠</div>{field('amount','Amount','number')}<Card><div className="between"><span>Wallet balance</span><b>Demo only</b></div><p className="muted">Reward rates and subscription limits are not configured.</p></Card><Action onClick={demo}>Subscribe (demo)</Action></>;
 case 'My Team':return <>{serviceHero('My Team','Community overview · Demo','Team')}<div className="metrics">{['Members','Active members','Community rewards'].map(n=><Metric key={n} name={n} value="0"/>)}</div><Card><h3>Community activity</h3><Empty label="No team members yet"/><Action onClick={()=>go('Referral')}>Invite a member</Action></Card></>;
 case 'Referral':return <>{serviceHero('Team invitation','Preview your invitation code','Team')}<Card className="service-form"><h3>Your demo invitation code</h3><div className="referral-code">NOVA-{session.slice(0,8).toUpperCase()}</div><Action onClick={async()=>{try{await navigator.clipboard.writeText('NOVA-'+session.slice(0,8).toUpperCase());notify('Demo code copied')}catch{notify('Copy the displayed code manually')}}}>Copy invitation code</Action><p className="muted">Preview only. Codes do not register members or earn commissions.</p></Card></>;
 case 'My Bid':return <>{serviceHero('My Bid','Track your NFT bidding activity','Bid')}<Tabs items={['All','Processing','Completed']} value={range} onChange={setRange}/>{activityRows(history.filter(x=>x.type==='Bid'))}<Action onClick={()=>go('Assets')}>Browse collection</Action></>;
 case 'Orders':return <>{serviceHero('My Orders','Track your collection orders','Assets')}<div className="metrics">{['Orders','Bought','Sold'].map(n=><Metric key={n} name={n} value="0"/>)}</div>{activityRows(history.filter(x=>['Buy','Sold'].includes(x.type)))}</>;
 case 'Details':return <>{serviceHero('Transaction details','Review your demo account activity','Earn')}{activityRows(history)}</>;
 case 'Tutorials':return <>{serviceHero('Help & tutorials','Learn how to navigate NovaLoveNFT','Comprehensive')}{[['Explore your wallet','View balances and transfer previews.'],['Reserve a collection','Choose an amount and submit a demo reservation.'],['Account security','Review profile and security settings.'],['Team invitations','Copy your demo invitation code.']].map(([t,d])=><Card key={t}><h3>{t}</h3><p>{d}</p></Card>)}</>;
 case 'Records':return <><Dropdown label="Type" value={range} onChange={setRange} options={['All','Buy','Sold','Reservation','Reward','Deposit','Withdraw']}/><div className="segmented">{['All','Today','Week','Month'].map(x=><button className={range===x?'active':''} key={x} onClick={()=>setRange(x)}>{x}</button>)}</div>{history.length?<Card>{history.map((x,i)=><div className="record" key={i}><span>{x.text}</span><small>{x.date}</small></div>)}</Card>:<Empty/>}</>;
 case 'Check-in Task':return <Card className="center"><h3>Daily Check-in Progress</h3><div className="between"><span>Cumulative Reward Claimed</span><span className="coin">{checkIn?'1 (demo)':'0'}</span></div><Action onClick={()=>demoApi('check-in',{})}>Check in</Action><p className="muted small">This check-in is local and carries no real asset or reward.</p></Card>;
 case 'Menu':return <>{['Home',...NAV,'Deposit','Withdraw','Records','Settings'].map(x=><LinkRow key={x} name={x} onClick={()=>go(x)}/>)}</>;
 default:return <Empty/>;
 }}
 const back=()=>go(financialPages.includes(page)?(page==='Deposit'||page==='Withdraw'?'My':page==='Subscribe'?'Earn':'Settings'):['Records','Settings'].includes(page)?'My':page==='Check-in Task'?'Verify':'Home');
 return <div className="site-frame">
 <Header go={go} notify={notify}/>
 <main className="page-content with-nav">{!['Home',...NAV].includes(page)&&<PageTitle name={nameUpper==='SECURITY'?'Google Verification':page} back={back}/>}
 {inner()}<Footer/></main>
 <nav className="bottom-nav" aria-label="Primary navigation">{NAV.map((x,i)=><React.Fragment key={x}><button className={page===x?'active':''} aria-current={page===x?'page':undefined} onClick={()=>go(x)}><span className="nav-icon"><Icon name={x}/></span>{x}</button></React.Fragment>)}</nav>
 {toast&&<div className="toast" role="status">{toast}</div>}
 <span className="demo-label">DEMO</span>
 </div>
}
