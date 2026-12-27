"use client";
import { useState } from "react";
export default function ShareButtons({title,pt}:{title:string;pt:boolean}){
 const [copied,setCopied]=useState(false);
 const url=typeof window!=="undefined"?window.location.href:"";
 const share=(href:string)=>window.open(href,"_blank","noopener,noreferrer");
 return <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-black uppercase">
  <span className="text-neutral-600">{pt?"Compartilhar":"Share"}</span>
  <button onClick={async()=>{await navigator.clipboard.writeText(url);setCopied(true);setTimeout(()=>setCopied(false),2000);}} className="border-2 border-black px-3 py-1.5 hover:bg-black hover:text-white">{copied?(pt?"Link copiado":"Link copied"):(pt?"Copiar link":"Copy link")}</button>
  <button onClick={()=>share(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`)} className="border-2 border-black px-3 py-1.5 hover:bg-black hover:text-white">LinkedIn</button>
  <button onClick={()=>share(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`)} className="border-2 border-black px-3 py-1.5 hover:bg-black hover:text-white">X</button>
 </div>;
}
