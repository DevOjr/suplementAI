import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, ExternalLink, Layers, Package, ShieldCheck, Utensils, Star } from "lucide-react";
import { ProductActions } from "@/components/product-actions";

import { ProductStickyCtaLoader } from "@/components/product-sticky-cta-loader";
import { ProductGallery } from "@/components/product-gallery";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  fetchCategoryBySlug,
  fetchProductBySlug,
  fetchProducts,
  getBestOffer,
  getProductCostPerDose,
  storeCtaLabel,
} from "@/lib/catalog";
import { calculateCostPerDose, formatBRL } from "@/lib/pricing";

// Revalida a ficha a cada minuto: preço e disponibilidade vêm do banco.
export const revalidate = 60;

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const products = await fetchProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);

  if (!product) {
    return { title: "Produto não encontrado" };
  }

  const costPerDose = getProductCostPerDose(product);

  return {
    title: `${product.name} — ${product.brand}`,
    description: `${product.name} (${product.brand}) com custo por dose de ${formatBRL(
      costPerDose,
    )}. Veja a matemática completa e o menor preço entre as lojas parceiras.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = await fetchCategoryBySlug(product.categorySlug);
  const bestOffer = getBestOffer(product);
  const costPerDose = getProductCostPerDose(product);
  const bestPrice = bestOffer?.priceInCents ?? 0;

  const others=(await fetchProducts()).filter(x=>x.categorySlug===product.categorySlug&&x.id!==product.id).sort((a,b)=>getProductCostPerDose(a)-getProductCostPerDose(b)).slice(0,3);
  return (
    <div className="relative mx-auto min-h-screen w-full max-w-[390px] bg-[#f3f7ff] px-[14px] pb-[100px] pt-[14px] md:max-w-[390px] md:shadow-[0_0_60px_#1247d033]">
      <div className="flex items-center justify-between"><Link href="/produtos" className="text-[#091b40]"><ArrowLeft size={20}/></Link><Image src="/images/logo-transparente.svg" alt="SuplementAI" width={120} height={51} className="h-[38px] w-auto object-contain"/><ProductActions title={product.name}/></div>
      <p className="mt-[10px] text-[9px] text-slate-500">Início &nbsp;›&nbsp; {category?.name} &nbsp;›&nbsp; <span className="font-bold text-[#1247d0]">{product.brand}</span></p>
      <div className="mt-[8px]"><ProductGallery media={product.media ?? (product.images ?? [product.imageUrl]).map((src)=>({type:"image" as const,src}))} alt={`${product.name} — ${product.brand}`} badge={product.badge}/></div>
      <div className="mt-[12px] flex items-start justify-between gap-[10px]"><div><span className="rounded-[6px] bg-[#1247d0] px-[7px] py-[3px] text-[8px] font-bold text-white">✓ ESCOLHA DO SUPLEMENTAÍ</span> <span className="text-[8px] font-bold text-emerald-600">● EM ESTOQUE</span><h1 className="mt-[6px] text-[19px] font-extrabold leading-[22px] text-[#091b40]">{product.name}</h1><p className="mt-[4px] flex items-center gap-[3px] text-[10px] text-slate-600"><Star size={11} className="fill-[#ffd90f] text-[#ffd90f]"/><b>{product.rating.toFixed(1).replace(".",",")}</b> ({product.reviewCount} avaliações)</p></div><div className="shrink-0 rounded-[13px] bg-[#ffd90f] px-[12px] py-[8px] text-center"><p className="text-[17px] font-black leading-[18px]">{formatBRL(costPerDose)}</p><p className="text-[8px] font-bold">por dose</p></div></div>
      <div className="mt-[12px] grid grid-cols-3 divide-x divide-[#e5ecf7] rounded-[14px] bg-white py-[10px] text-center shadow-sm"><div><p className="flex items-center justify-center gap-[4px] text-[14px] font-extrabold"><Layers size={14} className="text-[#1247d0]"/>{product.totalServings}</p><p className="text-[8px] text-slate-500">doses</p></div><div><p className="flex items-center justify-center gap-[4px] text-[14px] font-extrabold"><Utensils size={14} className="text-[#1247d0]"/>{product.servingSizeDesc}</p><p className="text-[8px] text-slate-500">por dose</p></div><div><p className="flex items-center justify-center gap-[4px] text-[14px] font-extrabold"><Package size={14} className="text-[#1247d0]"/>{category?.name}</p><p className="text-[8px] text-slate-500">categoria</p></div></div>
      <p className="mt-[12px] rounded-[14px] border-l-4 border-[#f14e95] bg-white p-[12px] text-[11px] leading-[15px] text-slate-600 shadow-sm">{product.description}</p>
      <div className="mt-[12px] flex items-center justify-between rounded-[14px] bg-white p-[12px] shadow-sm"><div><p className="text-[8px] text-slate-500">Pote</p><p className="text-[20px] font-black text-[#091b40]">{formatBRL(bestPrice)}</p><p className="text-[9px] text-slate-500">no {bestOffer?.store}</p><p className="text-[8px] font-bold text-emerald-600">✓ Menor preço encontrado</p></div><Image src={product.imageUrl} alt={product.name} width={72} height={72} className="h-[72px] w-[72px] rounded-[10px] object-contain"/></div>
      {bestOffer&&<a href={`/api/out/${bestOffer.id}`} target="_blank" rel="nofollow sponsored noopener" className="mt-[12px] flex items-center justify-center gap-[6px] rounded-full bg-[#ee2972] py-[13px] text-[13px] font-bold text-white shadow">Ver menor preço <ExternalLink size={14}/></a>}
      <p className="mt-[8px] flex items-center justify-center gap-[4px] text-[8.5px] text-slate-500"><ShieldCheck size={11} className="text-[#1247d0]"/> Compra segura · Redirecionamento oficial · Preço atualizado hoje</p>
      <p className="mt-[6px] text-center text-[8px] text-slate-400">Transparência: podemos receber uma comissão se você comprar por este link, sem custo extra para você.</p>
      {others.length>0&&<><div className="mt-[18px] flex items-center justify-between"><h2 className="text-[13px] font-extrabold text-[#091b40]">Compare com outras opções</h2><Link href={`/produtos?categoria=${product.categorySlug}`} className="text-[9px] font-bold text-[#1247d0]">Ver todas ›</Link></div><div className="mt-[8px] space-y-[8px]">{others.map(o=><Link key={o.id} href={`/produtos/${o.slug}`} className="flex items-center justify-between rounded-[13px] bg-white p-[10px] shadow-sm"><div className="flex items-center gap-[10px]"><Image src={o.imageUrl} alt={o.name} width={48} height={48} className="h-[48px] w-[48px] rounded-[9px] object-contain"/><div><p className="text-[11px] font-bold text-[#091b40]">{o.name}</p><p className="text-[8.5px] text-slate-500">{o.brand} · {o.totalServings} doses</p></div></div><div className="text-right"><p className="text-[11px] font-extrabold">{formatBRL(getBestOffer(o)?.priceInCents??0)}</p><p className="rounded bg-[#ffd90f] px-[5px] text-[9px] font-black">{formatBRL(getProductCostPerDose(o))}/dose</p></div></Link>)}</div></>}
    </div>
  );
}
