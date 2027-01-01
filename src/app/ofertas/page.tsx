import Image from "next/image";
import Link from "next/link";
import { BarChart3, Flame, LayoutGrid, Medal, Milk, Package, ShieldCheck, Star, Zap } from "lucide-react";
import { fetchProducts, getBestOffer, getProductCostPerDose } from "@/lib/catalog";
import { formatBRL } from "@/lib/pricing";
export const metadata={title:"Ofertas em alta"};
export default async function OfertasPage({searchParams}:{searchParams:Promise<{categoria?:string}>}){
 const sp=await searchParams; let products=await fetchProducts();
 if(sp.categoria) products=products.filter(p=>p.categorySlug===sp.categoria);
 products=[...products].sort((a,b)=>getProductCostPerDose(a)-getProductCostPerDose(b));
 const cat=sp.categoria??"";
 const filters=[["","Todos",LayoutGrid],["whey-protein","Whey",Milk],["creatina","Creatina",Package],["pre-treino","Pré-Treino",Zap]] as const;
 const medals=["#ffd90f","#cbd5e1","#f59e0b","#1247d0","#f14e95"];
 return (<div className="relative mx-auto min-h-screen w-full max-w-[390px] bg-[#f3f7ff] px-[14px] pb-[100px] pt-[14px] md:max-w-[390px] md:shadow-[0_0_60px_#1247d033]">
  <div className="relative -mx-[14px] -mt-[14px] h-[92px] overflow-hidden bg-[#e5effd]"><Image src="/images/header-comparador.svg" alt="" width={390} height={136} className="absolute inset-0 h-full w-full object-cover"/><div className="relative px-[14px] pt-[14px]"><Image src="/images/logo-transparente.svg" alt="SuplementAI" width={130} height={55} className="h-[42px] w-auto object-contain"/></div></div>
  <h1 className="mt-[14px] text-[30px] font-black leading-[32px] tracking-[-1px] text-[#091b40]">Ofertas <span className="text-[#ee2972]">em alta</span></h1>
  <p className="mt-[4px] text-[10.5px] leading-[14px] text-slate-500">Ranking pelo menor custo por dose.<br/>Mais economia pra você, sem abrir mão da qualidade.</p>
  <span className="mt-[10px] inline-flex items-center gap-[5px] rounded-full bg-white px-[10px] py-[6px] text-[8.5px] font-bold shadow-sm"><BarChart3 size={12} className="text-[#e0b900]"/> Atualizado hoje · Preços verificados</span>
  <div className="mt-[12px] flex gap-[7px] overflow-x-auto pb-[4px]"><span className="flex shrink-0 items-center gap-[5px] rounded-full bg-[#1247d0] px-[12px] py-[8px] text-[9.5px] font-bold text-white"><Flame size={12}/>Menor custo/dose</span>{filters.map(([slug,label,Icon])=><Link key={slug} href={slug?`/ofertas?categoria=${slug}`:"/ofertas"} className={`flex shrink-0 items-center gap-[5px] rounded-full px-[12px] py-[8px] text-[9.5px] font-bold transition active:scale-95 ${cat===slug?"bg-[#091b40] text-white":"bg-white text-[#091b40] shadow-sm"}`}><Icon size={12}/>{label}</Link>)}</div>
  <div className="mt-[12px] space-y-[10px]">{products.map((p,i)=>{const o=getBestOffer(p);return <article key={p.id} className={`relative flex gap-[10px] rounded-[16px] bg-white p-[11px] shadow-sm ${i===0?"ring-2 ring-[#ffd90f]":""}`}>
   <span className="absolute -left-[4px] -top-[4px] flex h-[28px] w-[28px] items-center justify-center rounded-full text-[12px] font-black text-white shadow" style={{background:medals[i]??"#94a3b8"}}>{i+1}</span>
   <Link href={`/produtos/${p.slug}`} className="shrink-0"><Image src={p.imageUrl} alt={p.name} width={76} height={96} className="h-[96px] w-[76px] object-contain"/></Link>
   <div className="min-w-0 flex-1"><span className="rounded-[5px] bg-[#e5effd] px-[6px] py-[2px] text-[7.5px] font-bold text-[#1247d0]">{p.categorySlug==="whey-protein"?"Whey Protein":p.categorySlug==="creatina"?"Creatina":"Pré-Treino"}</span>
   <Link href={`/produtos/${p.slug}`}><h2 className="mt-[4px] text-[12px] font-extrabold leading-[14px] text-[#091b40]">{p.name}</h2></Link>
   <p className="text-[8.5px] text-slate-500">{p.brand} · {p.totalServings} doses</p>
   <p className="mt-[2px] flex items-center gap-[3px] text-[8.5px]"><Star size={10} className="fill-[#ffd90f] text-[#ffd90f]"/><b>{p.rating.toFixed(1).replace(".",",")}</b> ({p.reviewCount})</p>
   <div className="mt-[6px] flex items-end justify-between gap-[6px]"><span className="rounded-[9px] bg-[#ffd90f] px-[8px] py-[5px] text-[11px] font-black">{formatBRL(getProductCostPerDose(p))}<span className="text-[7.5px]"> /dose</span></span><div className="text-right"><p className="text-[15px] font-black leading-[16px]">{o?formatBRL(o.priceInCents):""}</p><p className="text-[7.5px] text-slate-500">por pote · {o?.store}</p></div></div>
   {o&&<a href={`/api/out/${o.id}`} target="_blank" rel="nofollow sponsored noopener" className="mt-[7px] block rounded-full bg-[#ee2972] py-[8px] text-center text-[10px] font-bold text-white transition active:scale-[0.98]">Ver oferta →</a>}
   </div></article>})}</div>
  <p className="mt-[14px] flex items-center justify-center gap-[5px] text-[9px] text-slate-500"><ShieldCheck size={12} className="text-[#1247d0]"/> Preços atualizados hoje · Fontes verificadas</p>
 </div>);
}
