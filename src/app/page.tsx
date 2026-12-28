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
      <section className="overflow-hidden rounded-[2rem] shadow-sm ring-1 ring-slate-100"><Image src="/images/hero-mockup.svg" alt="Compare o custo por dose" width={837} height={930} priority className="h-auto w-full" /></section>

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
