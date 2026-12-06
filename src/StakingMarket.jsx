import React, {useState} from 'react';
import EmptyState from './EmptyState.jsx';

const sections = ['Stake', 'Collection', 'My Stake'];
const zones = ['All', 'Exclusive Zone', 'Free Zone'];

export default function StakingMarket({items, history, enabled, busy, onStake, hideBalance}) {
 const [section, setSection] = useState('Stake');
 const [zone, setZone] = useState('All');
 const [query, setQuery] = useState('');
 const [sort, setSort] = useState('');
 const [rulesView, setRulesView] = useState('');
 const positions = history.filter(record=>record.type==='Stake' && record.position).map(record=>record.position);
 const searchText = query.trim().toLowerCase();
 const visibleItems = items.filter(item=>
  (zone==='All'||item.zone===zone) && item.name.toLowerCase().includes(searchText)
 );
 if(sort) visibleItems.sort((a,b)=>sort==='low'?a.amount-b.amount:b.amount-a.amount);

 return <section className="sr-page">
  <h1>Stake</h1>
  <div className="sr-tabs" role="group" aria-label="Staking sections">
   {sections.map(name=><button key={name} aria-pressed={section===name} className={section===name?'active':''}
    onClick={()=>setSection(name)}>{name}</button>)}
  </div>
  {section==='Stake'&&<>
   <div className="sr-tabs" role="group" aria-label="Staking zones">
    {zones.map(name=><button key={name} aria-pressed={zone===name} className={zone===name?'active':''}
     onClick={()=>setZone(name)}>{name}</button>)}
   </div>
   <div className="sr-content">
    <label>Search by name <input type="search" value={query} onChange={event=>setQuery(event.target.value)}/></label>
    <label> Sort <select value={sort} onChange={event=>setSort(event.target.value)}>
     <option value="">Default</option><option value="low">Lowest price</option><option value="high">Highest price</option>
    </select></label>
    <button className="sr-info" aria-label="Staking rules" aria-expanded={!!rulesView} onClick={()=>setRulesView(value=>value?'':'Overview')}>i</button>
    {rulesView&&<div className="sr-info-box">
     <div className="sr-tabs" role="group" aria-label="Staking information">
      {['Overview','Rules'].map(view=><button key={view} aria-pressed={rulesView===view}
       onClick={()=>setRulesView(view)}>{view}</button>)}
     </div>
     <p>{rulesView==='Overview'
      ?'Browse Nova Love’s simulated staking offers and review your positions in My Stake.'
      :'Test positions use the configured level, amount, fee and duration. No real funds or rewards are involved.'}</p>
    </div>}
   </div>
   {visibleItems.length===0&&(zone!=='All'&&!searchText?<p className="sr-info-box">No offers are currently available in this zone.</p>:<EmptyState/>)}
   {visibleItems.map(item=><article className="sr-order" key={item.id}>
    {item.image&&<img className="tm-art" src={item.image} alt={item.name}/>}
    <h2>{item.name}</h2><p>{item.description}</p>
    <p>Level {item.level} · {item.durationHours} hours · {item.amount} test USDT</p>
    <button className="sr-confirm" disabled={!enabled||busy||item.level!==0} onClick={()=>onStake(item.id)}>Test stake</button>
   </article>)}
  </>}
  {section==='Collection'&&<EmptyState/>}
  {section==='My Stake'&&(positions.length?positions.map(position=><article key={position.id} className="sr-order">
   <strong>{position.name}</strong>
   <p>Test amount {hideBalance?'••••':position.amount} USDT · Fee {hideBalance?'••••':position.fee}</p>
   <small>Ends {new Date(position.endsAt).toLocaleString()} · Simulation</small>
  </article>):<EmptyState/>)}
 </section>;
}
