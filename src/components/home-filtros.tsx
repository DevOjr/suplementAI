"use client";
import Link from "next/link";
import { useState } from "react";
const cats=[{label:"⬢ Creatina",href:"/produtos?categoria=creatina"},{label:"⬣ Whey",href:"/produtos?categoria=whey-protein"},{label:"⚡ Pré-Treino",href:"/produtos?categoria=pre-treino"}];
export function HomeFiltros(){const [sel,setSel]=useState(-1);return(<div className="flex justify-center gap-[6px]">{cats.map((c,i)=>(<Link key={c.label} href={c.href} onClick={()=>setSel(i)} className={`flex items-center gap-[5px] rounded-full border h-[32px] border-[#dce4f0] px-[12px] rounded-[15px] text-[11.3px] font-bold ${sel===i?"bg-[#0b2a6b] text-white":"bg-white text-[#091b40]"}`}>{c.label}</Link>))}</div>);}
