import React, {useState} from 'react';
import EmptyState from './EmptyState.jsx';

const sections = ['Stake', 'Collection', 'My Stake'];

export default function StakingMarket({items, history, enabled, busy, onStake, hideBalance}) {
 const [section, setSection] = useState('Stake');
 const [query, setQuery] = useState('');
 const [sort, setSort] = useState('');
 const [showRules, setShowRules] = useState(false);
 const positions = history.filter(record=>record.type==='Stake' && record.position).map(record=>record.position);
 const visibleItems = items.filter(item=>item.name.toLowerCase().includes(query.trim().toLowerCase()));
 if(sort) visibleItems.sort((a,b)=>sort==='low'?a.amount-b.amount:b.amount-a.amount);

 return <section className="sr-page">
  <h1>Stake</h1>
  <div className="sr-tabs" role="group" aria-label="Staking sections">
   {sections.map(name=><button key={name} aria-pressed={section===name} className={section===name?'active':''}
    onClick={()=>setSection(name)}>{name}</button>)}
  </div>
  {section==='Stake'&&<>
   <div className="sr-content">
    <label>Search by name <input type="search" value={query} onChange={event=>setQuery(event.target.value)}/></label>
    <label> Sort <select value={sort} onChange={event=>setSort(event.target.value)}>
     <option value="">Default</option><option value="low">Lowest price</option><option value="high">Highest price</option>
    </select></label>
    <button className="sr-info" aria-label="Staking rules" aria-expanded={showRules} onClick={()=>setShowRules(value=>!value)}>i</button>
    {showRules&&<p className="sr-info-box">Staking is available in the test environment. Test positions use the configured amount and duration. No real funds or rewards are involved.</p>}
   </div>
   {visibleItems.length===0&&<EmptyState/>}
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
