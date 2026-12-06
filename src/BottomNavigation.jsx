import React from 'react';
import './BottomNavigation.css';

export default function BottomNavigation({items,page,go,t}){
 return <nav className="nova-dock" aria-label="Primary navigation">
  {items.map((item,index)=><button key={item} type="button" aria-current={item===page?'page':undefined}
   onClick={()=>go(item)}>
   <span className="nova-dock-icon" aria-hidden="true" style={{
    '--dock-icon-x':(index%3)*50+'%',
    '--dock-icon-y':Math.floor(index/3)*100+'%'
   }}/>
   <span className="nova-dock-label">{t(item)}</span>
  </button>)}
 </nav>;
}
