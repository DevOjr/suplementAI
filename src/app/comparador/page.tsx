import Image from "next/image";
import Link from "next/link";
import { fetchProducts, getBestOffer, getProductCostPerDose } from "@/lib/catalog";
import { formatBRL, formatCostPerDose } from "@/lib/pricing";
export const metadata={title:"Comparador"};
export default async function ComparadorPage({searchParams}:{searchParams:Promise<{a?:string;b?:string}>}){
 const products=await fetchProducts(); const params=await searchParams;
 const a=products.find(p=>p.slug===params.a)??products[5]??products[0];
 const b=products.find(p=>p.slug===params.b&&p.id!==a.id)??products.find(p=>p.id!==a.id)??products[1];
 const winner=getProductCostPerDose(a)<=getProductCostPerDose(b)?a:b;
 const rows:[string,(p:typeof a)=>string][]=[
  ["Custo por dose",p=>formatCostPerDose(getProductCostPerDose(p))],
  ["Doses",p=>`${p.totalServings} de ${p.servingSizeDesc}`],
  ["Pote",p=>{const o=getBestOffer(p);return o?formatBRL(o.priceInCents):"—";}],
  ["Avaliação",p=>p.rating?`${p.rating.toFixed(1).replace(".",",")} (${p.reviewCount??0})`:"—"],
 ];
 return (<section className="mx-auto max-w-3xl px-4 pb-28 pt-8 md:pb-12">
  <h1 className="text-3xl font-extrabold text-slate-900">Comparador</h1>
  <div className="relative mt-6 grid grid-cols-2 gap-3">
   {[a,b].map(p=>(<div key={p.id} className="rounded-3xl bg-white p-4 text-center shadow-sm ring-1 ring-slate-100">
    <Image src={p.imageUrl} alt={p.name} width={180} height={180} className="mx-auto h-40 w-40 object-contain"/>
    <p className="mt-2 text-sm font-bold text-slate-900">{p.name}</p>
    <Link href={`/produtos/${p.slug}`} className="mt-3 inline-block rounded-full bg-[#F14E95] px-4 py-2 text-sm font-bold text-white">Ver menor preço</Link>
   </div>))}
   <span className="absolute left-1/2 top-24 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-[#F14E95] font-extrabold text-white">VS</span>
  </div>
  <div className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
   {rows.map(([label,fn])=>(<div key={label} className="grid grid-cols-[1fr_auto_auto] gap-4 border-b border-slate-100 py-3 last:border-0">
    <span className="text-slate-500">{label}</span><strong className="w-24 text-right">{fn(a)}</strong><strong className="w-24 text-right">{fn(b)}</strong></div>))}
  </div>
  <p className="mt-5 rounded-3xl bg-[#FFD90F] p-5 text-center text-lg font-extrabold text-slate-900">Mais barato por dose: {winner.brand}</p>
  <div className="mt-6 flex flex-wrap gap-2">{products.map(p=>(<Link key={p.id} href={`/comparador?a=${a.slug}&b=${p.slug}`} className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-[#2F64D6] ring-1 ring-slate-200">{p.brand}</Link>))}</div>
 </section>);
}
