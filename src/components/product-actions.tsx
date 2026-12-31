"use client";
import { Heart, Share2 } from "lucide-react";
import { useState } from "react";
export function ProductActions({title}:{title:string}){
 const [fav,setFav]=useState(false);
 async function share(){ const url=window.location.href; if(navigator.share){await navigator.share({title,url});}else{await navigator.clipboard.writeText(url);} }
 return <div className="flex gap-[8px]"><button aria-label="Compartilhar" onClick={share} className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white shadow-sm transition active:scale-90"><Share2 size={14}/></button><button aria-label="Favoritar" onClick={()=>setFav(!fav)} className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white shadow-sm transition active:scale-90"><Heart size={14} className={fav?"fill-[#f14e95] text-[#f14e95]":"text-[#f14e95]"}/></button></div>;
}
