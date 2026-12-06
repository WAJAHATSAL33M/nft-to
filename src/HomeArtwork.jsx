import React from 'react';

const iconNames=['Globe','Bell','Menu','Incentives','Staking','USDT','Email','X','TikTok','Discord','Telegram','Facebook','Instagram','YouTube','Download','Home'];

export function HomeIcon({name}){
 const index=iconNames.indexOf(name);
 return <span className="home-generated-icon" aria-hidden="true" style={{
  '--icon-x':(index%4)*100/3+'%',
  '--icon-y':Math.floor(index/4)*100/3+'%'
 }}/>;
}
