import MemberMission from './MemberMission.jsx';
import StakingMarket from './StakingMarket.jsx';
import {LocaleProvider,useLocale,LanguageMenu} from './Locale.jsx';
import TestMarketAdmin from './TestMarketAdmin.jsx';
import AuthPages from './AuthPages.jsx';
import CommunityEnthusiasts from './CommunityEnthusiasts.jsx';
import CommunityContributions from './CommunityContributions.jsx';
import ReferralPage from './ReferralPage.jsx';
import OrderDetails from './OrderDetails.jsx';
import {DepositPage,WithdrawPage} from './WalletPages.jsx';
import ProfileAvatar from './ProfileAvatar.jsx';
import {SettingsHome,GoogleSettings,UserSettings} from './SettingsPages.jsx';
import {TokenIcon} from './TokenIcon.jsx';
import AssetsPage from './AssetsPage.jsx';
import StakePromoPopup from './StakePromoPopup.jsx';
import PopupAdmin from './PopupAdmin.jsx';
import './StakeReference.css';
import AnnouncementPage from './AnnouncementPage.jsx';
import EmptyState from './EmptyState.jsx';
import {privateDesignPreview} from './previewMode.js';
import React,{useEffect,useState} from 'react';
import Brand,{BrandSymbol} from './Brand.jsx';
import ReferenceIcon from './ReferenceIcon.jsx';
import NftImage,{artworkTitle,useGeneratedArtwork} from './NftImage.jsx';
import HomePage from './HomePage.jsx';
import EarnPage from './EarnPage.jsx';
import StakePage from './StakePage.jsx';

const NAV=['Stake','Earn','Reserve','Assets','Verify','My'];
const ART=[0,1,2,3].map((id,i)=>({id,nounId:id,name:'Noun #'+id,price:['31.38','144.76','70.52','59.34'][i]}));
const PIECES=[4,5,6,7].map((id,i)=>({id,nounId:id,name:'Noun #'+id,price:['213','203','200','218'][i]}));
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
function Icon({name}){const paths={Logout:'M10 3H4v18h6M9 12h13m-5-5 5 5-5 5',Eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',EyeOff:'M3 3l18 18M10 5h2c6 0 10 7 10 7a18 18 0 0 1-4 4M6 6a18 18 0 0 0-4 6s4 7 10 7h2',Crown:'M2 6l5 5 5-8 5 8 5-5-3 13H5z',Gem:'M3 8l4-5h10l4 5-9 13zM3 8h18M7 3l5 18 5-18',"Community enthusiasts":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-4M16 3a4 4 0 0 1 0 8","Community contributions":"M8 3h8v7a4 4 0 0 1-8 0zM8 5H3v3a4 4 0 0 0 5 4M16 5h5v3a4 4 0 0 1-5 4M12 14v6M8 21h8","Community orders":"M5 5h14v17H5zM9 3h6v4H9zM8 11h8M8 15h8M8 19h5","Referral":"M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6M9 10l6-4M9 14l6 4","My Bid":"M5 3l9 9-4 4-9-9zM12 14l8 8M13 4l7 7M2 22h10","Details":"M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h8","Deposit":"M3 5h18v16H3zM12 2v12m-4-4 4 4 4-4","Withdraw":"M3 9v12h18V9M12 15V2m-4 4 4-4 4 4","Tutorials":"M2 8l10-5 10 5-10 5zM6 10v7c4 3 8 3 12 0v-7M22 8v9","Settings":"M9 2h6l1 4 4 1 2 5-3 3v4l-5 3-3-2-4 1-4-4 1-4-2-3 3-5 4 1zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8","Mint":"M12 2l9 5v10l-9 5-9-5V7zM12 7v10M7 12h10","Collection":"M3 3h18v18H3zM3 17l6-6 4 4 3-3 5 5M16 7h.01","Orders":"M2 3h3l3 13h11l3-9H6M9 21h.01M18 21h.01","Quick Access":"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z","Common Functions":"M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",Comprehensive:'M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5',Reserve:'M12 2 3 6v7c0 5 9 9 9 9s9-4 9-9V6zM8 12l3 3 5-6',Team:'M8 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM1 22v-4a7 7 0 0 1 14 0v4M17 3a4 4 0 0 1 0 8M18 14a6 6 0 0 1 5 6v2',Activity:'M13 2 3 14h8l-1 8 11-13h-9z',Bid:'M5 3l9 9-4 4-9-9zM12 14l8 8M13 4l7 7M2 22h10',Home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z',Earn:'M3 6c0-4 18-4 18 0s-18 4-18 0m0 0v5c0 4 18 4 18 0V6M3 11v5c0 4 18 4 18 0v-5',Stake:'M12 2 22 7v10l-10 5L2 17V7zM2 7l10 5 10-5M12 12v10',Assets:'M3 5h16v15H3zM19 10h3v6h-7v-6z',My:'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 22v-3a8 8 0 0 1 16 0v3',Bell:'M5 17h14l-2-4V8a5 5 0 0 0-10 0v5zM10 21h4',Menu:'M3 5h18M3 12h18M3 19h18'};return <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]||paths.Assets}/></svg>}
function DashboardNavIcon({name,active}){const color=active?'#ed348e':'#6d5969';const paths={Reserve:'M5 5h14v16H5zM8 3v4m8-4v4M5 10h14m-10 5 2 2 4-4',Verify:'M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6l-9-4Zm-4 10 3 3 5-5',Stake:'M12 2.5 22 8v9.5L12 23 2 17.5V8L12 2.5ZM2 8l10 5.5L22 8M12 13.5v9',Assets:'M3 7V5a2 2 0 0 1 2-2h15v18H5a2 2 0 0 1-2-2V7Zm17 4h-6a2.8 2.8 0 0 0 0 5.6h6M15 13.8h.1',Earn:'M12 7V5c0-2 2.5-3.5 5.5-3.5S23 3 23 5v12c0 2-2.5 3.5-6 3.5M12 5c0 2 2.5 3.5 5.5 3.5S23 7 23 5M17 12.5c3.5 0 6-1.5 6-3.5M17 16.5c3.5 0 6-1.5 6-3.5M1 12c0-2 3.6-3.5 8-3.5s8 1.5 8 3.5-3.6 3.5-8 3.5S1 14 1 12Zm0 0v8c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5v-8M1 16c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5'};return <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{name==='My'?<g fill={active?color:'none'} stroke={active?'none':color}><circle cx="12" cy="6.5" r="4.5"/><path d="M3 22v-2.4a9 9 0 0 1 18 0V22Z" strokeLinejoin="round"/></g>:<path d={paths[name]} />}</svg>}
function Header({go,notify}){const [languages,setLanguages]=useState(false);return <header className="topbar">
 <button className="brand-button" onClick={()=>go('Home')} aria-label="Go to home"><Brand/></button>
 <div className="top-actions"><button onClick={()=>go('Announcement')} aria-label="Notifications"><Icon name="Bell"/><i/></button><button onClick={()=>setLanguages(v=>!v)} aria-label="Language" aria-expanded={languages}><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg></button><button onClick={()=>go('Menu')} aria-label="Open menu"><Icon name="Menu"/></button></div>
 {languages&&<LanguageMenu onClose={()=>setLanguages(false)}/>}</header>}
function Tabs({items,value,onChange}){return <div className="tabs">{items.map(item=><button key={item} className={value===item?'active':''} onClick={()=>onChange(item)}>{item}</button>)}</div>}
function Action({children,onClick,outline=false}){return <button className={outline?'outline-btn':'gradient-btn'} onClick={onClick}>{children}</button>}
function PageTitle({name,back}){return <div className="page-title"><button aria-label="Go back" onClick={back}>‹</button><b>{name}</b></div>}
function Tether(){return <TokenIcon className="tether-mark"/>}
function Card({children,className=''}){return <section className={'panel '+className}>{children}</section>}
function Empty(){return <EmptyState/>}
function Metric({name,value}){return <div className="metric"><span>{name}</span><b>{value}</b></div>}
function NftCard({item,onSelect}){const generated=useGeneratedArtwork();const name=generated?artworkTitle(item.nounId):item.name;return <article className="nft-card asset-product"><div className="nft-image"><NftImage key={item.nounId} id={item.nounId} generated={generated} className="asset-nft-photo"/></div><div className="nft-info"><strong>{name}</strong><span className="asset-price-label">{generated?"AI artwork":"Nouns DAO · CC0"} · Illustrative price</span><div className="asset-price"><Tether/><b>{Number(item.price).toFixed(2)}</b><small>USDT</small></div><Action onClick={()=>onSelect({...item,name})}>View details</Action></div></article>}
function TextInput({label,type='text',placeholder='',value,onChange}){return <label className="field">{label}<input type={type} placeholder={placeholder||label} value={value} onChange={e=>onChange(e.target.value)}/></label>}
function Dropdown({label,value,onChange,options}){return <label className="field">{label}<select value={value} onChange={e=>onChange(e.target.value)}>{options.map(x=><option key={x} value={x}>{x}</option>)}</select></label>}
function LinkRow({name,onClick,detail='›'}){return <button className="link-row" onClick={onClick}><span>{name}</span><span>{detail}</span></button>}
function Footer(){return <footer>Nova Love NFT · Demonstration interface · Not a live financial service</footer>}

export default function App(){return <LocaleProvider><AppContent/></LocaleProvider>}
function AppContent(){const {t}=useLocale();
 const [page,setPage]=useState('Home');
 const [hideBalance,setHideBalance]=useState(()=>localStorage.getItem('nova-hide-balance')==='true');
 useEffect(()=>{localStorage.setItem('nova-hide-balance',String(hideBalance))},[hideBalance]);
 const [history,setHistory]=useState([]);
 const [points,setPoints]=useState(0);
 const [displayName,setDisplayName]=useState('Nova Guest');
 const [busy,setBusy]=useState(false);
 const [totpEnabled,setTotpEnabled]=useState(false);
 const [session,setSession]=useState(()=>sessionStorage.getItem('nova-test-session')||'');
 const [accountUid,setAccountUid]=useState('');
 const [signedIn,setSignedIn]=useState(false);
 const [walletBalance,setWalletBalance]=useState(0);
 const [nextPage,setNextPage]=useState('My');
 function applyState(x){setAccountUid(x.uid||'');setTotpEnabled(!!x.totpEnabled);setWalletBalance(Number(x.walletBalance)||0);setHistory(x.records||[]);setPoints(x.points||0);setCheckIn(x.lastCheckIn===new Date().toISOString().slice(0,10));setDisplayName(x.profile?.name||'Nova Guest')}
 async function demoApi(path,body){if(accountUid){notify('This operation is unavailable for development accounts.');return;}if(!signedIn){go('Login');return}if(busy)return;setBusy(true);try{const r=await fetch('/api/demo/'+path,{method:'POST',headers:{'Content-Type':'application/json','x-demo-session':session},body:JSON.stringify(body)});const x=await r.json();if(!r.ok)throw Error(x.error||'Request failed');applyState(x);notify('Saved in demo session. No real transaction occurred.');return x}catch(e){notify(e.message||'Demo server unavailable')}finally{setBusy(false)}}
 useEffect(()=>{if(session)return;let active=true;fetch('/api/account/state').then(r=>{if(!r.ok)throw Error();return r.json()}).then(x=>{if(active){applyState(x);setSignedIn(true)}}).catch(()=>{});return()=>{active=false}},[session]);
 useEffect(()=>{if(!session)return;let active=true;fetch('/api/demo/state',{headers:{'x-demo-session':session}}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(x=>{if(active){applyState(x);setSignedIn(true)}}).catch(()=>{if(active){setSignedIn(false);setSession('');sessionStorage.removeItem('nova-test-session')}});return()=>{active=false}},[session]);
 const [toast,setToast]=useState('');
 const [reserveTab,setReserveTab]=useState('Reserve');
 const [serviceUnavailable,setServiceUnavailable]=useState(false);
 const serviceDialog=React.useRef(null);
 useEffect(()=>{const dialog=serviceDialog.current;if(serviceUnavailable&&!dialog.open)dialog.showModal();else if(!serviceUnavailable&&dialog.open)dialog.close()},[serviceUnavailable]);
 const [earnTab,setEarnTab]=useState('Growth Finance');
 const [earnSub,setEarnSub]=useState('Earn');
 const [financeDetail,setFinanceDetail]=useState(null);
 const [assetTab,setAssetTab]=useState('NFT');
 const [verifyTab,setVerifyTab]=useState('Mission');
 const [checkInSource,setCheckInSource]=useState('My');
 const [reserveAmount,setReserveAmount]=useState(50);
 const [network,setNetwork]=useState('USDT-TRON');
 const [form,setForm]=useState({address:'',amount:'',code:'',name:'',email:'',phone:'',password:'',password2:'',country:'Pakistan',gender:'Select Gender',birthday:''});
 const [checkIn,setCheckIn]=useState(false);
 const [range,setRange]=useState('All');
 const [recordType,setRecordType]=useState('All');
 const [recordPeriod,setRecordPeriod]=useState('All');
 const [config,setConfig]=useState({ads:{enabled:false},reservation:{min:50,max:150}});
 const [promoOpen,setPromoOpen]=useState(false);
 const promo=config.stakePopup;
 useEffect(()=>{setPromoOpen(false);if(!privateDesignPreview||!promo?.enabled||promo.placement!==page)return;const key='nova-promo-'+promo.id+'-'+page;try{if(promo.frequency==='session'&&sessionStorage.getItem(key))return;sessionStorage.setItem(key,'1')}catch{}setPromoOpen(true)},[page,promo?.id,promo?.enabled,promo?.placement,promo?.frequency]);
 useEffect(()=>{fetch('/api/config').then(r=>r.ok?r.json():null).then(x=>{if(x?.mode==='demo')setConfig(x)}).catch(()=>{})},[]);
 useEffect(()=>{if(!toast)return;const timer=setTimeout(()=>setToast(''),3200);return()=>clearTimeout(timer)},[toast]);
 function notify(msg){setToast(msg)}
 function go(name){if(name==='Check-in Task')setCheckInSource(page==='Points'?'Points':'My');if(!signedIn&&!['Home','Login','Sign up','Forgot Password'].includes(name)){setNextPage(name);setPage('Login')}else setPage(name);window.scrollTo({top:0,behavior:'instant'})}
 async function testLogin(username,password){const r=await fetch('/api/test/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username,password})});const x=await r.json();if(!r.ok)throw Error(x.error||'Test login unavailable');sessionStorage.setItem('nova-test-session',x.token);setSession(x.token);applyState(x.state);setSignedIn(true);setPage(nextPage);window.scrollTo(0,0)}
 async function accountLogin(path,body){const r=await fetch('/api/account/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const x=await r.json();if(!r.ok)throw Error(x.error||'Account unavailable');sessionStorage.removeItem('nova-test-session');setSession('');applyState(x.state);setSignedIn(true);setPage(nextPage);window.scrollTo(0,0)}
 async function logout(){const isAccount=!!accountUid;setAccountUid('');const token=session;setSignedIn(false);setSession('');sessionStorage.removeItem('nova-test-session');setHistory([]);setPoints(0);setWalletBalance(0);setDisplayName('Nova Guest');setNextPage('My');setPage('Login');try{await fetch(isAccount?'/api/account/logout':'/api/test/logout',{method:'POST',headers:{'x-demo-session':token}})}catch{notify('Local session ended. Server logout could not be confirmed.')}}

 function update(name,value){setForm(v=>({...v,[name]:value}))}
 function record(text){setHistory(v=>[{text,date:new Date().toLocaleDateString()},...v]);notify('Saved locally as a demo. No transaction occurred.')}
 function demo(){notify(demoWarning)}
 function field(name,label,type='text',placeholder){return <TextInput label={label} type={type} placeholder={placeholder} value={form[name]} onChange={v=>update(name,v)}/>}
 const nameUpper=page.toUpperCase();
 const financialPages=['Deposit','Withdraw','Subscribe','Security','Change Password','Profile'];
 function listCards(items){return <div className="nft-grid">{items.map((item,i)=><NftCard key={item.name+i} item={item} onSelect={it=>notify(it.name+' — sample NFT; marketplace not connected')}/>)}</div>}
 function my(){
 const money=hideBalance?'••••':'0';
 const shortcuts=(items)=><div className="pink-shortcuts">{items.map(([label,target,icon])=><button key={label} onClick={()=>target?go(target):setServiceUnavailable(true)}><span className="shortcut-icon"><ReferenceIcon name={icon||label}/></span><span className="shortcut-label">{label}</span></button>)}</div>;
 const stats=(items)=><div className="pink-stats">{items.map(([value,label])=><div key={label}><b>{value}</b><span>{label}</span></div>)}</div>;
 const cube=(small=false)=><div className={'reference-cube '+(small?'mini-cube':'')} aria-hidden="true"><img className="nova-dashboard-art" src={small?'/nova-profile-orbit.webp':'/nova-wallet-cluster.webp'} alt="" width={small?96:144} height={small?61:115} draggable="false"/></div>;
 return <div className="pink-home screenshot-home">
 <section className="reference-profile"><ProfileAvatar/><div className="reference-identity"><div className="reference-name"><strong>{displayName}</strong><span className="reference-medal" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#ad55cb" stroke="#e29eea" d="m12 1 4 3 5 1 1 5-1 5-4 2-5 5-4-4-5-2-1-5 1-5 5-2Z"/><path fill="#fff" d="m12 6 1.7 3.4 3.8.6-2.8 2.7.7 3.8-3.4-1.8-3.4 1.8.7-3.8L6.5 10l3.8-.6Z"/></svg></span><button className="reference-eye" aria-label={hideBalance?'Show balances':'Hide balances'} aria-pressed={hideBalance} onClick={()=>setHideBalance(v=>!v)}><Icon name={hideBalance?'EyeOff':'Eye'}/></button></div><div className="reference-uid"><span>UID: {(accountUid||'DEMO-'+session.slice(0,8).toUpperCase())}</span><button className="uid-copy" aria-label="Copy demo UID" title="Copy UID" onClick={async()=>{try{await navigator.clipboard.writeText((accountUid||'DEMO-'+session.slice(0,8).toUpperCase()));notify('UID copied')}catch{notify('Could not copy. Select and copy the displayed UID.')}}}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3v13h2"/></svg></button></div><div className="reference-pills"><button onClick={()=>go('Level')}><Icon name="Crown"/> Level 0 <span>›</span></button><button onClick={()=>go('Points')}><Icon name="Gem"/> {points} Points <span>›</span></button></div></div>{cube(true)}</section>
 <section className="pink-card reference-wallet"><div className="reference-wallet-values"><span>Wallet Balance</span><h2><Tether/>{hideBalance?'••••':walletBalance.toFixed(2)}</h2><span>NOVA Wallet Balance</span><h2><TokenIcon currency="NOVA" className="reference-nova"/>{hideBalance?'••••':'0.00'}</h2></div>{cube()}</section>
 <section className="pink-card reference-income"><div className="income-line income-head"><span></span><span>Daily income</span><span>Total income</span></div>{['Comprehensive','Reserve','Team','Activity','Stake','NOVA Finance','Growth Finance'].map(n=><div className="income-line" key={n}><span><em><ReferenceIcon name={n==='Stake'?'Stake income':n==='Reserve'?'Reserve income':n}/></em>{n}</span><b><Tether/>{money}</b><b>{n==='Stake'?<TokenIcon currency="NOVA" className="reference-nova"/>:<Tether/>}{money}</b></div>)}</section>
 <section className="pink-card reference-group"><h3><em><ReferenceIcon name="My Team"/></em> My Team <button aria-label="View my team" onClick={()=>go('My Team')}>›</button></h3>{stats([[money,'Community rewards'],['0','Valid Members'],['0','A enthusiast'],['0','B+C enthusiasts']])}{shortcuts([['Community enthusiasts','Community Enthusiasts'],['Community contributions','Community Contributions'],['Community orders','Community Orders'],['Referral','Referral']])}</section>
 <section className="pink-card reference-group"><h3><em><ReferenceIcon name="Orders"/></em> My Orders <button onClick={()=>go('Orders')}>Check Orders ›</button></h3>{stats([['0','Orders'],['0','Processing'],['0','Bought'],['0','Sold']])}{shortcuts([['Check-in Task','Check-in Task','Check-in Task'],['Details','Details'],['Deposit','Deposit'],['Withdraw','Withdraw']])}</section>
 <section className="pink-card reference-group"><h3><em><ReferenceIcon name="Quick Access"/></em> Quick Access <button onClick={()=>go('Menu')}>Quick Access ›</button></h3>{shortcuts([['Assets','Assets'],['Earn','Earn'],['Reserve','Reserve'],['Stake','Stake']])}</section>
 <section className="pink-card reference-group"><h3><em><ReferenceIcon name="Common Functions"/></em> Common Functions</h3>{shortcuts([['Tutorials','Tutorials'],['Settings','Settings'],['Mint',null],['Collection',null]])}</section>
 <button className="account-logout" onClick={logout}><Icon name="Logout"/> Log out</button>
 </div>
 }
 function home(){return <HomePage go={go}/>}
 function reserve(){return <StakePage onSell={id=>demoApi('reservation-sell',{id})} walletBalance={walletBalance} tab={reserveTab} setTab={setReserveTab} go={go} hideBalance={hideBalance} config={{...config,testAccountsEnabled:config.testAccountsEnabled&&!!session&&!accountUid}} reserveAmount={reserveAmount} setReserveAmount={setReserveAmount} onReserve={()=>demoApi('reserve',{amount:reserveAmount})} busy={busy} history={history}/>}
 function earn(){return <EarnPage plans={config.earnPlans||[]} onSubscribe={id=>demoApi('subscribe-preview',{id})} busy={busy} walletBalance={walletBalance} go={go} hideBalance={hideBalance} history={history}/>}
 function assets(){return <AssetsPage walletBalance={walletBalance} go={go} hideBalance={hideBalance} history={history} collection={listCards([...ART,...PIECES])}/>}
 function nftGallery(){const items=assetTab==='NFT'?ART:PIECES;return <section className="assets-v3"><div className="earn-intro"><span className="earn-eyebrow">NOVA LOVE / COLLECTIONS</span><h1>Assets</h1><p>Explore sample digital art and collectibles.</p></div><div className="asset-tabs" role="group" aria-label="Asset category">{['NFT','Art','Collectibles'].map(x=><button key={x} className={assetTab===x?'selected':''} aria-pressed={assetTab===x} onClick={()=>setAssetTab(x)}>{x}</button>)}</div><div className="earn-section-title"><h2>{assetTab} collection</h2><span>{items.length} previews</span></div>{listCards(items)}<Card className="asset-learning"><h3><Icon name="Tutorials"/> Investor learning</h3><p>Understand NFTs, price risk, fees, wallet safety and the difference between a demo and a live market.</p><Action onClick={()=>go('Investor Guide')}>Explore investor guide</Action></Card><p className="earn-footnote">All displayed prices are illustrative, not market quotes or investment returns.</p></section>}
 function accountRow(icon,title,description,target){return <button key={title} className="account-service-row" onClick={()=>go(target)}><span className="account-service-icon"><Icon name={icon}/></span><span className="account-service-text"><strong>{title}</strong><small>{description}</small></span><span className="account-chevron" aria-hidden="true">›</span></button>}
 function pointsPage(){return <section className="account-v4"><div className="earn-intro"><span className="earn-eyebrow">NOVA LOVE / REWARDS</span><h1>Rewards & missions</h1><p>Explore your demo points and daily activities.</p></div><div className="account-summary"><div className="between"><span>Reward points</span><Icon name="Gem"/></div><h2>{points} <small>PTS</small></h2><p>Points · No cash value</p></div><div className="account-tabs" role="group" aria-label="Rewards sections">{['Mission','Points Store','Share & Win'].map(x=><button key={x} aria-pressed={verifyTab===x} className={verifyTab===x?'selected':''} onClick={()=>setVerifyTab(x)}>{x}</button>)}</div>{verifyTab==='Mission'?<><Card className="reward-task"><div className="between"><span className="account-service-icon"><Icon name="Activity"/></span><span className="reward-status">{checkIn?'Completed':'Available'}</span></div><h3>Daily check-in</h3><p>Complete today's demo mission and collect one demo point.</p><div className="reward-progress"><i style={{width:checkIn?'100%':'0%'}}/></div><div className="between"><small>{checkIn?'1 of 1 completed':'0 of 1 completed'}</small><b>{checkIn?'100%':'0%'}</b></div><Action onClick={()=>go('Check-in Task')}>{checkIn?'View check-in':'Check in today'}</Action></Card><Card className="account-services"><h3>Community missions</h3>{['Login','Grade A Team Login','Grade B Team Login','Grade C Team Login'].map(x=><div key={x} className="account-service-row"><span className="account-service-icon"><Icon name="Team"/></span><span className="account-service-text"><strong>{x}</strong><small>Not configured</small></span></div>)}</Card></>:verifyTab==='Points Store'?<Card className="reward-task"><div className="reward-art"><Icon name="Gem"/></div><h3>Points Store</h3><p>Explore future reward redemption options. No prizes, lottery entries or payouts are currently available.</p><div className="reward-balance"><span>Available demo points</span><b>{points} PTS</b></div><button className="gradient-btn" disabled>Redemption unavailable</button></Card>:<><Card className="reward-task"><div className="reward-art"><Icon name="Referral"/></div><h3>Share & Win</h3><p>Share your demo invitation code. No commissions or rewards are currently offered.</p><Action onClick={()=>go('Referral')}>View invitation code</Action></Card><Card className="account-services"><h3>Community channels</h3>{['Facebook','Instagram','Threads','TikTok','YouTube'].map(x=><div key={x} className="account-service-row"><span className="account-service-icon"><Icon name="Referral"/></span><span className="account-service-text"><strong>{x}</strong><small>Official link not configured</small></span></div>)}</Card></>}</section>}
 function records(){const now=Date.now(),today=new Date().toISOString().slice(0,10);const items=history.filter(r=>{if(recordType!=='All'&&r.type!==recordType)return false;if(recordPeriod==='All')return true;const d=Date.parse(r.date);if(!Number.isFinite(d))return false;if(recordPeriod==='Today')return new Date(d).toISOString().slice(0,10)===today;return d<=now&&d>=now-(recordPeriod==='Week'?7:30)*86400000});return <section className="account-v4"><div className="account-summary"><div className="between"><span>Transaction records</span><Icon name="Details"/></div><h2>{history.length} <small>RECORDS</small></h2><p>Demo account activity only</p></div><Card className="record-filter"><Dropdown label="Transaction type" value={recordType} onChange={setRecordType} options={['All','Buy','Sold','Reservation','Reward','Deposit','Withdraw']}/><div className="account-tabs" role="group" aria-label="Record date range">{['All','Today','Week','Month'].map(x=><button key={x} aria-pressed={recordPeriod===x} className={recordPeriod===x?'selected':''} onClick={()=>setRecordPeriod(x)}>{x}</button>)}</div></Card><Card className="account-services"><div className="between"><h3>Activity history</h3><small>{items.length} records</small></div>{items.length?items.map((x,i)=><div className="account-service-row" key={i}><span className="account-service-icon"><Icon name={x.type==='Reward'?'Gem':'Details'}/></span><span className="account-service-text"><strong>{hideBalance?(x.type||'Activity')+' simulation':x.text}</strong><small>{x.date}</small></span><span className="reward-status">Demo</span></div>):<div className="account-empty"><EmptyState description="No matching records"/><button className="outline-btn" onClick={()=>{setRecordType('All');setRecordPeriod('All')}}>Reset filters</button></div>}</Card></section>}
 function serviceHero(title,description,icon){return <div className="premium-hero service-hero"><span>NOVA LOVE · ACCOUNT</span><h2>{title}</h2><p>{description}</p><div className="premium-orb"><Icon name={icon}/></div></div>}
 function activityRows(items){return items.length?<Card>{items.map((x,i)=><div className="record" key={i}><span>{x.text}</span><small>{x.date}</small></div>)}</Card>:<Card><Empty label="No records yet"/></Card>}
 function inner(){if(!signedIn&&!['Home','Login','Sign up','Forgot Password'].includes(page))return <AuthPages page="Login" go={go} onAccount={accountLogin} developmentSignupEnabled={config.developmentSignupEnabled} onTestLogin={testLogin} testEnabled={config.testAccountsEnabled}/>;switch(page){
 case 'Home':return home();
 case 'Stake':return <StakingMarket items={config.testNFTs||[]} history={history} enabled={config.testAccountsEnabled&&!!session&&!accountUid} busy={busy} hideBalance={hideBalance} onStake={id=>demoApi('stake-preview',{id})}/>;
 case 'Reserve':return reserve();
 case 'Earn':return earn();
 case 'Assets':return assets();
 case 'NFT Gallery':return nftGallery();
 case 'Verify':return <MemberMission go={go}/>;
 case 'Points':return pointsPage();
 case 'Level':return <section className="account-v4"><Card><h2>Level 0</h2><p>Level advancement requirements are currently unavailable.</p></Card></section>;
 case 'Community Orders':return <Card><Empty label="No community orders yet"/></Card>;
 case 'My':return my();
 case 'Deposit':return <DepositPage go={go}/>;
 case 'Withdraw':return <WithdrawPage go={go}/>;
 case 'Settings':return <SettingsHome totpEnabled={totpEnabled} onLogout={logout} go={go} displayName={displayName} points={points} notify={notify}/>;
 case 'Profile':return <UserSettings go={go} displayName={displayName} onSave={name=>demoApi('profile',{name})}/>;
 case 'Change Password':return <section className="account-v4"><Card className="account-form"><div className="reward-art"><Icon name="Reserve"/></div><h3>Password management</h3><p>A verified authentication service must be connected before you can change a password. Do not enter real credentials in this demo.</p><button className="gradient-btn" disabled>Change password unavailable</button></Card></section>;
 case 'Security':if(accountUid)return <section><p>Account-level Google Authenticator binding is not enabled yet.</p><button onClick={()=>go('Settings')}>Back</button></section>;return <GoogleSettings go={go} notify={notify} session={session} onBound={setTotpEnabled}/>;
 case 'Subscribe':return <><div className="finance-art">💠</div>{field('amount','Amount','number')}<Card><div className="between"><span>Wallet balance</span><b>Demo only</b></div><p className="muted">Reward rates and subscription limits are not configured.</p></Card><Action onClick={demo}>Subscription unavailable</Action></>;
 case 'Community Enthusiasts':return <CommunityEnthusiasts go={go}/>;
 case 'Community Contributions':return <CommunityContributions go={go} hideBalance={hideBalance}/>;
 case 'My Team':return <>{serviceHero('My Team','Community overview','Team')}<div className="metrics">{['Members','Active members','Community rewards'].map(n=><Metric key={n} name={n} value="0"/>)}</div><Card><h3>Community activity</h3><Empty label="No team members yet"/><Action onClick={()=>go('Referral')}>Invite a member</Action></Card></>;
 case 'Referral':return <ReferralPage go={go} displayName={displayName} session={session} notify={notify} hideBalance={hideBalance}/>;
 case 'My Bid':return <>{serviceHero('My Bid','Track your NFT bidding activity','Bid')}<Tabs items={['All','Processing','Completed']} value={range} onChange={setRange}/>{activityRows(history.filter(x=>x.type==='Bid'))}<Action onClick={()=>go('Assets')}>Browse collection</Action></>;
 case 'Orders':return <>{serviceHero('My Orders','Track your collection orders','Assets')}<div className="metrics">{['Orders','Bought','Sold'].map(n=><Metric key={n} name={n} value="0"/>)}</div>{activityRows(history.filter(x=>['Buy','Sold'].includes(x.type)))}</>;
 case 'Details':return <OrderDetails go={go} displayName={displayName} points={points} hideBalance={hideBalance} history={history}/>;
 case 'Investor Guide':return <>{serviceHero('Investor guide','Learn the basics before making decisions','Tutorials')}{[['1. NFT fundamentals','An NFT is a token associated with an asset or record. Ownership rights depend on its terms.'],['2. Price and liquidity','Displayed prices do not guarantee resale value. Thin markets can make selling difficult or impossible.'],['3. Fees and networks','Understand transaction fees and network compatibility before using a real wallet.'],['4. Wallet security','Never share your recovery phrase or private key. Verify addresses independently.'],['5. Risk and due diligence','Check ownership, contract permissions, platform legitimacy and applicable rules. Returns are never guaranteed.'],['6. Demo versus live','This site uses simulated balances and sample prices. It does not accept real funds or execute trades.']].map(([t,d])=><Card key={t}><h3>{t}</h3><p>{d}</p></Card>)}</>;
 case 'Tutorials':return <>{serviceHero('Help & tutorials','Learn how to navigate NovaLoveNFT','Comprehensive')}{[['Explore your wallet','View balances and transfer previews.'],['Reserve a collection','Choose an amount and submit a demo reservation.'],['Account security','Review profile and security settings.'],['Team invitations','Copy your demo invitation code.']].map(([t,d])=><Card key={t}><h3>{t}</h3><p>{d}</p></Card>)}</>;
 case 'Records':return records();
 case 'Check-in Task':return <section className="account-v4"><Card className="reward-task"><div className="reward-art"><Icon name="Activity"/></div><h3>Daily Check-in Progress</h3><p>Each check-in adds one demo point.</p><div className="between"><span>Cumulative points claimed</span><b>{points} PTS</b></div><div className="reward-progress"><i style={{width:checkIn?'100%':'0%'}}/></div><div className="between"><small>Today's progress</small><b>{checkIn?'1 / 1':'0 / 1'}</b></div><button className="gradient-btn" disabled={checkIn||busy} onClick={()=>demoApi('check-in',{})}>{checkIn?'Completed today':busy?'Saving…':'Check in now'}</button></Card></section>;
 case 'Announcement':return <AnnouncementPage/>;
 case 'Test Market Admin':return <TestMarketAdmin onSaved={x=>setConfig(c=>({...c,reservation:x.reservation,testNFTs:x.nfts.filter(n=>n.enabled)}))}/>;
 case 'Popup Admin':return <PopupAdmin onSaved={popup=>setConfig(c=>({...c,stakePopup:popup}))}/>;
 case 'Login':case 'Sign up':case 'Forgot Password':return <AuthPages key={page} page={page} go={go} onAccount={accountLogin} developmentSignupEnabled={config.developmentSignupEnabled} onTestLogin={testLogin} testEnabled={config.testAccountsEnabled}/>;
 case 'Test tools':return <section className="account-v4"><Card className="account-form"><h3>Test account tools</h3><p>Simulated balance: {walletBalance.toFixed(2)} USDT. No real funds.</p><Action onClick={()=>demoApi('topup',{})}>Add 100 test USDT</Action><Action onClick={()=>{if(window.confirm('Reset this test account and clear its activity?'))demoApi('reset',{})}}>Reset test account</Action><Action onClick={()=>go('Records')}>Review test records</Action><Action onClick={()=>go('Reserve')}>Test reservation</Action></Card></section>;
 case 'Menu':return <>{['Home',...NAV,'Login','Sign up','Deposit','Withdraw','Records','Settings',...(signedIn&&!accountUid?['Test tools']:[]),...(privateDesignPreview?['Popup Admin','Test Market Admin']:[])].map(x=><LinkRow key={x} name={x} onClick={()=>go(x)}/>)}</>;
 default:return <Empty/>;
 }}
 const back=()=>go(page==='Check-in Task'?checkInSource:financialPages.includes(page)?(page==='Deposit'||page==='Withdraw'?'My':page==='Subscribe'?'Earn':'Settings'):['Records','Settings','My Team','Referral','My Bid','Orders','Details','Tutorials','Level','Points','Community Orders'].includes(page)?'My':'Home');
 return <div className={['Login','Sign up','Forgot Password'].includes(page)?'site-frame auth-reference-frame':page==='My'?'site-frame my-reference-frame':page==='Home'?'site-frame home-reference-frame':page==='Earn'?'site-frame earn-reference-frame':page==='Announcement'?'site-frame announcement-reference-frame':['Stake','Reserve'].includes(page)?'site-frame stake-reference-frame':page==='Assets'?'site-frame assets-reference-frame':page==='Details'?'site-frame order-details-frame':page==='Referral'?'site-frame referral-reference-frame':['Community Contributions','Community Enthusiasts'].includes(page)?'site-frame community-reference-frame':['Settings','Profile','Security'].includes(page)?'site-frame settings-reference-frame':['Deposit','Withdraw'].includes(page)?'site-frame wallet-reference-frame':'site-frame'}>
 <Header go={go} notify={notify}/>
 {signedIn&&!accountUid&&<aside className="site-preview-notice" role="note">Test account · Simulated funds only · No real transactions.</aside>}
 {config.testAccountsEnabled&&!signedIn&&<aside className="site-preview-notice" role="note">Test environment · Simulated funds only.</aside>}
 <main className="page-content with-nav">{!['Home','Announcement','Settings','Profile','Security','Deposit','Withdraw','Details','Referral','Community Contributions','Community Enthusiasts','Login','Sign up','Forgot Password',...NAV].includes(page)&&<PageTitle name={nameUpper==='SECURITY'?'Google Verification':page} back={back}/>}
 {inner()}{!['Home','Login','Sign up','Forgot Password'].includes(page)&&<Footer/>}</main>
 {!["Login","Sign up","Forgot Password"].includes(page)&&<nav className="bottom-nav" aria-label="Primary navigation">{NAV.map((x,i)=><React.Fragment key={x}><button className={page===x?'active':''} aria-current={page===x?'page':undefined} onClick={()=>go(x)}><span className="nav-icon"><DashboardNavIcon name={x} active={page===x}/></span>{t(x)}</button></React.Fragment>)}</nav>}
 <dialog ref={serviceDialog} className="sr-reserve-modal" aria-labelledby="service-unavailable" onClose={()=>setServiceUnavailable(false)}>
  <h2 id="service-unavailable">Service currently not available.</h2>
  <form method="dialog"><button className="gradient-btn" autoFocus>OK</button></form>
 </dialog>
 {toast&&<div className="toast" role="status">{toast}</div>}
 {promo&&<StakePromoPopup open={promoOpen} data={promo} onClose={()=>setPromoOpen(false)} onParticipate={()=>{setPromoOpen(false);if(['Reserve',"Today's",'Collection'].includes(promo.cta)){setReserveTab(promo.cta);go('Reserve')}else if(NAV.includes(promo.cta))go(promo.cta)}}/>}
 
 </div>
}
