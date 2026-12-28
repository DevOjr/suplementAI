import Image from "next/image";
import Link from "next/link";
import { fetchProducts, getBestOffer, getProductCostPerDose } from "@/lib/catalog";
import { formatBRL, formatCostPerDose } from "@/lib/pricing";
export const metadata={title:"Ofertas em alta"};
export default async function OfertasPage(){
 const products=[...(await fetchProducts())].sort((a,b)=>getProductCostPerDose(a)-getProductCostPerDose(b));
 return (<section className="mx-auto max-w-3xl px-4 pb-28 pt-8 md:pb-12">
  <h1 className="text-3xl font-extrabold text-slate-900">Ofertas em alta</h1>
  <p className="mt-1 text-slate-600">Ranking pelo menor custo por dose, com preço real coletado.</p>
  <ol className="mt-6 space-y-4">
   {products.map((p,i)=>{const offer=getBestOffer(p);return (
    <li key={p.id} className="flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
     <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFD90F] text-lg font-extrabold text-slate-900">{i+1}</span>
     <Image src={p.imageUrl} alt={p.name} width={72} height={72} className="h-[72px] w-[72px] rounded-2xl object-contain"/>
     <div className="min-w-0 flex-1">
      <p className="truncate font-bold text-slate-900">{p.name}</p>
      <p className="text-xl font-extrabold text-[#F14E95]">{formatCostPerDose(getProductCostPerDose(p))} <span className="text-sm font-semibold text-slate-500">por dose</span></p>
      {offer&&<p className="text-sm text-slate-500">Pote {formatBRL(offer.priceInCents)} · {p.totalServings} doses</p>}
     </div>
     <Link href={`/produtos/${p.slug}`} className="shrink-0 rounded-full bg-[#F14E95] px-4 py-2.5 text-sm font-bold text-white">Ver</Link>
    </li>);})}
  </ol></section>);
}
