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
    <div className="mx-auto max-w-6xl px-3 pb-28 pt-3 md:pb-14">
      <section className="relative overflow-hidden rounded-[2rem] px-1 pt-2 sm:rounded-[2.5rem] sm:bg-white sm:p-14 sm:shadow-sm sm:ring-1 sm:ring-slate-100">
        <div aria-hidden className="absolute -right-24 top-16 h-[20rem] w-[20rem] rounded-full bg-[#FFD90F] sm:-right-16 sm:-top-16 sm:h-[28rem] sm:w-[28rem]" />
        <div className="relative grid grid-cols-[1.05fr_1fr] items-center gap-1 sm:grid-cols-2 sm:gap-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-bold text-slate-700 shadow-sm ring-1 ring-slate-100">📊 Mais de 120<br/>lojas comparadas</span>
            <h1 className="mt-4 text-[2.9rem] font-extrabold leading-[0.98] text-slate-950 sm:text-7xl">
              Compare o <span className="text-[#2F64D6] underline decoration-[#FFD90F] decoration-4 underline-offset-4">custo</span> por dose
            </h1>
            <p className="mt-4 text-sm leading-snug text-slate-600 sm:mt-6 sm:text-lg">Descubra quanto você realmente paga em cada dose e economize no seu suplemento.</p>
            {hero && <p className="mt-4 inline-block rounded-full bg-slate-50 px-4 py-2 text-sm font-bold text-slate-800 ring-1 ring-slate-100">{hero.totalServings} doses · {hero.servingSizeDesc} por dose</p>}
          </div>
          {hero && (
            <div className="relative text-center">
              <Image src="/images/brand/mascote-ofertas.png" alt="Mascote Suplementaí" width={150} height={150} className="absolute right-1 top-0 z-10 h-36 w-36 rounded-full object-cover mix-blend-multiply sm:h-44 sm:w-44" />
              <Image src={hero.imageUrl} alt={hero.name} width={520} height={520} priority className="mx-auto h-[17.5rem] w-[17.5rem] max-w-none -ml-6 translate-x-0 object-contain mix-blend-multiply sm:h-[30rem] sm:w-[30rem] sm:translate-x-0" />
              <p className="absolute bottom-2 right-1 rotate-[-4deg] rounded-2xl bg-[#FFD90F] px-4 py-2 text-2xl font-extrabold sm:px-6 sm:py-3 sm:text-4xl text-slate-950 shadow-lg">
                {formatCostPerDose(getProductCostPerDose(hero))}<span className="block text-base font-bold">por dose</span>
              </p>
            </div>
          )}
        </div>
      </section>

      {hero && rival && (
        <section className="mt-6 rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-slate-100 sm:p-7">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-extrabold text-slate-950">Comparador rápido</h2>
            <Link href="/comparador" className="text-sm font-bold text-[#2F64D6]">Ver tudo ›</Link>
          </div>
          <div className="relative mt-4 grid grid-cols-2 gap-3">
            {[hero,rival].map((p,i)=>{const o=getBestOffer(p);return (
              <Link key={p.id} href={`/produtos/${p.slug}`} className={`rounded-3xl p-4 ring-1 ${i===0?"bg-emerald-50/60 ring-emerald-200":"bg-slate-50 ring-slate-100"}`}>
                {i===0 && <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[11px] font-extrabold text-white">MAIS BARATO</span>}
                <Image src={p.imageUrl} alt={p.name} width={140} height={140} className="mx-auto mt-2 h-44 w-44 object-contain mix-blend-multiply" />
                <p className="mt-2 text-sm font-bold leading-tight text-slate-900">{p.name}</p>
                {o && <p className="mt-1 font-extrabold text-slate-950">{formatBRL(o.priceInCents)}</p>}
                <p className="font-bold text-emerald-600">{formatCostPerDose(getProductCostPerDose(p))} /dose</p>
              </Link>);})}
            <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#2F64D6] font-extrabold text-white shadow">⇄</span>
          </div>
        </section>
      )}

      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Categorias">
        {cats.map((c,i)=>(<Link key={c.href} href={c.href} className={`rounded-full px-5 py-2.5 font-bold ${i===0?"bg-[#2F64D6] text-white":"bg-white text-slate-800 ring-1 ring-slate-200"}`}>{c.label}</Link>))}
      </nav>
      <Link href="/comparador" className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#F14E95] py-5 text-2xl font-extrabold text-white shadow-lg shadow-pink-200">
        Comparar agora <ArrowRight size={22} />
      </Link>
      <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-slate-600">
        <li className="flex items-center gap-1.5"><ShieldCheck size={17} className="text-[#2F64D6]"/>Preços atualizados</li>
        <li className="flex items-center gap-1.5"><Store size={17} className="text-[#F14E95]"/>Lojas verificadas</li>
        <li className="flex items-center gap-1.5"><UserX size={17} className="text-amber-500"/>Sem cadastro</li>
      </ul>

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-extrabold text-slate-950">Ofertas em alta</h2>
          <Link href="/ofertas" className="text-sm font-bold text-[#2F64D6]">Ver todas ›</Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {ordered.slice(0,5).map(p=>{const o=getBestOffer(p);return (
            <Link key={p.id} href={`/produtos/${p.slug}`} className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
              <Image src={p.imageUrl} alt={p.name} width={160} height={160} className="mx-auto h-40 w-40 object-contain mix-blend-multiply" />
              <p className="mt-2 text-sm font-bold leading-tight text-slate-900">{p.name}</p>
              <p className="mt-1 text-lg font-extrabold text-slate-950">{formatCostPerDose(getProductCostPerDose(p))}<span className="text-xs text-slate-500"> /dose</span></p>
              {o && <p className="text-sm text-slate-500">Pote {formatBRL(o.priceInCents)}</p>}
            </Link>);})}
        </div>
      </section>
    </div>
  );
}
