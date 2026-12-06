import React,{useState} from 'react';
import './AnnouncementPage.css';

const introduction={
 title:'Welcome to NovaLoveNFT',
 category:'Nova',
 date:'2026-12-07',
 image:'/home-art/announcement-welcome.webp',
 description:'Explore NovaLoveNFT’s character collections, find your account tools under My, and check this page for updates from Nova Love.'
};

export default function AnnouncementPage(){
 const [selected,setSelected]=useState(false);
 const {title,category,date,image,description}=introduction;
 return <section className="nova-announcement">
  <div className="announcement-heading">
   {selected&&<button type="button" onClick={()=>setSelected(false)} aria-label="Back to announcements">‹</button>}
   <h1>Announcement</h1>
  </div>
  {selected?<article className="announcement-detail">
   <img src={image} alt="" width="640" height="360"/>
   <h2>{title}</h2><span className="announcement-tag">{category}</span><time dateTime={date}>{date}</time>
   <p>{description}</p>
  </article>:<button type="button" className="announcement-row" onClick={()=>setSelected(true)}>
   <span className="announcement-copy">
    <strong>{title}</strong><span className="announcement-tag">{category}</span><time dateTime={date}>{date}</time>
   </span>
   <img className="announcement-art" src={image} alt="" width="640" height="360"/>
  </button>}
 </section>;
}
