import React,{useEffect,useState} from 'react';
const source='/novalove-logo.webp';

// Remove only near-black background pixels from the original brand asset.
// Keep the original colored lettering and artwork; trim transparent margins.
const prepared=new Map();
function prepareLogo(symbol=false){
 if(prepared.has(symbol))return prepared.get(symbol);
 const promise=new Promise((resolve,reject)=>{
  const img=new Image();
  img.onload=()=>{try{
   const canvas=document.createElement('canvas');canvas.width=symbol?Math.round(img.naturalWidth*.241):img.naturalWidth;canvas.height=img.naturalHeight;
   const w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);
   const data=ctx.getImageData(0,0,w,h),p=data.data;
   let x0=w,y0=h,x1=-1,y1=-1;
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=(y*w+x)*4;const peak=Math.max(p[i],p[i+1],p[i+2]);
    // Preserve bright and saturated artwork, soften the near-black fringes.
    const opacity=Math.max(0,Math.min(1,(peak-12)/34));
    p[i+3]=Math.round(p[i+3]*opacity);
    if(p[i+3]>24){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}
   }
   if(x1<x0)throw new Error('Empty brand image');
   ctx.putImageData(data,0,0);
   const pad=4;x0=Math.max(0,x0-pad);y0=Math.max(0,y0-pad);x1=Math.min(w-1,x1+pad);y1=Math.min(h-1,y1+pad);
   const crop=document.createElement('canvas');crop.width=x1-x0+1;crop.height=y1-y0+1;
   crop.getContext('2d').drawImage(canvas,x0,y0,crop.width,crop.height,0,0,crop.width,crop.height);
   resolve(crop.toDataURL('image/png'));
  }catch(e){reject(e)}};
  img.onerror=reject;img.src=source;
 });
 prepared.set(symbol,promise);
 promise.catch(()=>prepared.delete(symbol));
 return promise;
}
export default function Brand(){
 const [src,setSrc]=useState(null);
 useEffect(()=>{let active=true;prepareLogo().then(v=>{if(active)setSrc(v)}).catch(()=>{});return()=>{active=false}},[]);
 return src?<img className="brand-image brand-transparent" src={src} alt="NovaLoveNFT"/>:<span className="brand-loading" aria-label="NovaLoveNFT">NovaLoveNFT</span>;
}

export function BrandSymbol({className=''}){const [src,setSrc]=useState(null);useEffect(()=>{let active=true;prepareLogo(true).then(v=>{if(active)setSrc(v)}).catch(()=>{});return()=>{active=false}},[]);return src?<img className={'brand-symbol '+className} src={src} alt="" aria-hidden="true"/>:null;}
