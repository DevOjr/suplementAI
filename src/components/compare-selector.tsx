"use client";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { useState } from "react";
type Item={slug:string;name:string;brand:string;imageUrl:string;href:string};
export function CompareSelector({current,items}:{current:Item;items:Item[]}){
 const [q,setQ]=useState("");
 const list=items.filter(x=>(x.name+x.brand).toLowerCase().includes(q.toLowerCase()));
 return <details className="relative rounded-[13px] bg-white p-[8px] shadow-sm"><summary className="flex cursor-pointer list-none items-center gap-[7px]"><Image src={current.imageUrl} alt="" width={34} height={34} className="h-[34px] w-[34px] object-contain"/><span className="text-[9px] font-bold leading-[11px]">{current.name}<span className="block font-normal text-slate-500">{current.brand}</span></span></summary><div className="absolute z-20 mt-[8px] w-[210px] rounded-[12px] bg-white p-[8px] shadow-xl"><label className="flex items-center gap-[6px] rounded-full border border-[#dce4f0] px-[10px] py-[7px]"><Search size={12} className="text-[#1247d0]"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Pesquisar produto..." className="w-full bg-transparent text-[10px] outline-none"/></label><div className="mt-[6px] max-h-[200px] space-y-[4px] overflow-y-auto">{list.map(x=><Link key={x.slug} href={x.href} className="block rounded-[8px] bg-[#f3f7ff] px-[8px] py-[6px] text-[9px] font-semibold">{x.brand} — {x.name}</Link>)}{list.length===0&&<p className="px-[8px] py-[6px] text-[9px] text-slate-500">Nenhum produto encontrado.</p>}</div></div></details>;
}
