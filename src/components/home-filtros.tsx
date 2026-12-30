"use client";
import Link from "next/link";
import { useState } from "react";
const cats=[{label:"Creatina",icon:"🏋",href:"/produtos?categoria=creatina"},{label:"Whey",icon:"🗑",href:"/produtos?categoria=whey-protein"},{label:"Pré-Treino",icon:"⚡",href:"/produtos?categoria=pre-treino"}];
export function HomeFiltros(){const [sel,setSel]=useState(-1);return(<div className="flex justify-center gap-[6px]">{cats.map((c,i)=>(<Link key={c.label} href={c.href} onClick={()=>setSel(i)} className={`flex h-[32px] w-[118px] justify-center items-center gap-[7px] rounded-[15px] border px-[12px] text-[11.3px] font-bold ${sel===i?"border-[#1247d0] bg-[#1247d0] text-white":"border-[#dce4f0] bg-white text-[#091b40]"}`}><span className={i===2?"text-[#f14e95]":""}>{c.icon}</span>{c.label}{sel===i&&<span>✓</span>}</Link>))}</div>);}
