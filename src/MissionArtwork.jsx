import React from 'react';

const icons=['calendar','eye-closed','eye-open','level','points','check-in','login','team','gift','avatar','star','arrow'];

export default function MissionArtwork({name}){
 const index=icons.indexOf(name);
 return <span className="mission-artwork" aria-hidden="true" style={{
  '--art-x':(index%4)*100/3+'%',
  '--art-y':Math.floor(index/4)*50+'%'
 }}/>;
}
