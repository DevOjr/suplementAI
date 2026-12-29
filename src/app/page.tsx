import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Store, UserX } from "lucide-react";
import { fetchProducts, getBestOffer, getProductCostPerDose } from "@/lib/catalog";
import { formatBRL, formatCostPerDose } from "@/lib/pricing";
export const revalidate = 60;
export default async function HomePage() {
  const products = await fetchProducts();
  const ordered = [...products].sort((a,b)=>getProductCostPerDose(a)-getProductCostPerDose(b));
  const hero = ordered[0]; const rival = ordered[1] ?? ordered[0];
  const cats = [
    {label:"Creatina",href:"/produtos?categoria=creatina"},
    {label:"Whey",href:"/produtos?categoria=whey-protein"},
    {label:"Pré-Treino",href:"/produtos?categoria=pre-treino"},
  ];
  return (
    <div className="mx-auto w-full max-w-[390px] overflow-x-hidden px-3 md:max-w-6xl pb-28 pt-3 md:pb-14">
      <section className="relative overflow-hidden rounded-[2rem] shadow-sm ring-1 ring-slate-100">
        <Image src="/images/hero-arte.svg" alt="" width={1600} height={1200} priority className="absolute inset-0 h-full w-full object-cover object-[115%_center] scale-[0.9] origin-right sm:object-center" />
        <div className="relative flex h-[370px] md:min-h-[32rem] flex-col justify-center px-4 pb-4 pt-[92px] sm:min-h-[32rem] sm:p-12">
          <div className="max-w-[56%] relative z-10 sm:max-w-[46%]">
            <span className="inline-flex items-center gap-2 rounded-2xl bg-white/95 whitespace-nowrap px-2.5 py-1.5 text-[11px] font-bold text-slate-700 sm:px-3 sm:py-2 sm:text-xs shadow-sm ring-1 ring-slate-100"><span className="text-[#2F64D6]">▂▄▆</span> Mais de 120<br/>lojas comparadas</span>
            <h1 className="mt-4 text-[33px] font-extrabold leading-[1.05] tracking-tight text-[#0B1F4B] sm:text-7xl">
              Compare o <span className="text-[#2F64D6] underline decoration-[#FFD90F] decoration-4 underline-offset-4">custo</span> por dose
            </h1>
            <p className="mt-4 text-[9.6px] leading-snug text-slate-600 sm:text-lg">Descubra quanto você realmente paga em cada dose e economize no seu suplemento.</p>
            {hero && <p className="mt-4 inline-block rounded-full bg-white/95 whitespace-nowrap px-3 py-1.5 text-xs font-bold text-slate-800 sm:px-4 sm:py-2 sm:text-sm shadow-sm ring-1 ring-slate-100"><span className="text-[#7C5CFF]">⧉</span> {hero.totalServings} doses · {hero.servingSizeDesc} por dose</p>}
          </div>
          <p className="absolute right-3 top-16 z-20 rotate-[3deg] rounded-2xl bg-white px-3 py-2 text-[10.4px] font-bold leading-tight text-emerald-600 shadow-lg sm:right-10 sm:top-8 sm:text-base">↘ até 32%<span className="block">mais barato</span></p>
          {hero && (
            <p className="absolute bottom-10 right-2 z-20 rotate-[-4deg] rounded-2xl bg-[#FFD90F] px-4 py-2 text-2xl font-extrabold text-slate-950 shadow-lg border-2 border-dashed border-white outline outline-2 outline-[#FFD90F] sm:bottom-8 sm:right-10 sm:px-6 sm:py-3 sm:text-4xl">
              {formatCostPerDose(getProductCostPerDose(hero))}<span className="block text-xs font-bold sm:text-sm">por dose</span>
            </p>
          )}
        </div>
      </section>

      {hero && rival && (
        <section className="mt-3 rounded-[18px] bg-white p-3 shadow-sm ring-1 ring-slate-100 sm:p-7">
          <div className="flex items-center justify-between">
            <h2 className="text-[13px] font-bold tracking-tight text-[#091b40] sm:text-2xl"><span className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2F64D6] align-middle text-sm text-white">⇄</span>Comparador rápido</h2>
            <Link href="/comparador" className="text-sm font-bold text-[#2F64D6]">Ver tudo ›</Link>
          </div>
          <div className="relative mt-4 grid grid-cols-2 gap-3">
            {[hero,rival].map((p,i)=>{const o=getBestOffer(p);return (
              <Link key={p.id} href={`/produtos/${p.slug}`} className={`flex min-w-0 gap-2 overflow-hidden rounded-2xl p-2 ring-1 ${i===0?"bg-emerald-50/60 ring-emerald-200":"bg-slate-50 ring-slate-100"}`}>
                {i===0 && <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[11px] font-extrabold text-white">MAIS BARATO</span>}
                <Image src={p.imageUrl} alt={p.name} width={140} height={140} className="mx-auto mt-2 h-[75px] w-[63px] object-contain mix-blend-multiply" />
                <p className="mt-2 text-[10.3px] font-bold leading-tight text-[#091b40]">{p.name}</p>
                {o && <p className="mt-1 font-extrabold text-slate-950">{formatBRL(o.priceInCents)}</p>}
                <p className="font-bold text-emerald-600">{formatCostPerDose(getProductCostPerDose(p))} /dose</p>
              </Link>);})}
            <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#2F64D6] font-extrabold text-white shadow">⇄</span>
          </div>
        </section>
      )}

      <nav className="mt-3 flex flex-wrap justify-center gap-2" aria-label="Categorias">
        {cats.map((c,i)=>(<Link key={c.href} href={c.href} className={`rounded-full px-4 py-2 text-[11.3px] font-bold ${i===0?"bg-[#2F64D6] text-white":"bg-white text-slate-800 ring-1 ring-slate-200"}`}>{c.label}</Link>))}
      </nav>
      <Link href="/comparador" className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#F14E95] py-3 text-[19px] font-extrabold text-white shadow-lg shadow-pink-200">
        Comparar agora <ArrowRight size={22} />
      </Link>
      <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-slate-600">
        <li className="flex items-center gap-1.5"><ShieldCheck size={17} className="text-[#2F64D6]"/>Preços atualizados</li>
        <li className="flex items-center gap-1.5"><Store size={17} className="text-[#F14E95]"/>Lojas verificadas</li>
        <li className="flex items-center gap-1.5"><UserX size={17} className="text-amber-500"/>Sem cadastro</li>
      </ul>

      <section className="mt-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-[#0B1F4B] sm:text-3xl">Ofertas em alta</h2>
          <Link href="/ofertas" className="text-sm font-bold text-[#2F64D6]">Ver todas ›</Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {ordered.slice(0,5).map(p=>{const o=getBestOffer(p);return (
            <Link key={p.id} href={`/produtos/${p.slug}`} className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
              <Image src={p.imageUrl} alt={p.name} width={160} height={160} className="mx-auto h-[62px] w-[56px] object-contain mix-blend-multiply" />
              <p className="mt-2 text-[10.3px] font-bold leading-tight text-[#091b40]">{p.name}</p>
              <p className="mt-1 text-lg font-extrabold text-slate-950">{formatCostPerDose(getProductCostPerDose(p))}<span className="text-xs text-slate-500"> /dose</span></p>
              {o && <p className="text-sm text-slate-500">Pote {formatBRL(o.priceInCents)}</p>}
            </Link>);})}
        </div>
      </section>
    </div>
  );
}
