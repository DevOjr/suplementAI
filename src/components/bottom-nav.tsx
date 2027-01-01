"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, Scale, Flame, Sparkles } from "lucide-react";
const items=[
 {href:"/",label:"Início",Icon:Home},
 {href:"/produtos",label:"Produtos",Icon:LayoutGrid},
 {href:"/comparador",label:"Comparar",Icon:Scale},
 {href:"/ofertas",label:"Ofertas",Icon:Flame},
 {href:"/agentes-ia",label:"Agentes",Icon:Sparkles},
];
export function BottomNav(){
 const path=usePathname();
 return (
  <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden" aria-label="Navegação principal">
   <ul className="grid grid-cols-5">
    {items.map(({href,label,Icon})=>{
     const active=href==="/"?path==="/":path.startsWith(href);
     return (<li key={href}><Link href={href} className={`flex flex-col items-center gap-1 py-2.5 text-xs font-semibold ${active?"text-[#F14E95]":"text-slate-500"}`}><Icon size={24} strokeWidth={active?2.6:2}/>{label}</Link></li>);
    })}
   </ul>
  </nav>
 );
}
