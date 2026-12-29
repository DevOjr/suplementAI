import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { getBestOffer, getProductCostPerDose } from "@/lib/catalog";
import { formatBRL, formatCostPerDose } from "@/lib/pricing";
import type { Product } from "@/types/supplement";

export function ProductCard({ product }: { product: Product; index?: number }) {
  const offer = getBestOffer(product);
  return (
    <article className="relative rounded-[18px] bg-white p-3 shadow-sm ring-1 ring-slate-100">
      <Heart className="absolute right-3 top-3 h-4 w-4 text-slate-300" />
      <Link href={`/produtos/${product.slug}`}>
        <Image src={product.imageUrl} alt={product.name} width={160} height={160} className="mx-auto h-[104px] w-[104px] object-contain mix-blend-multiply" />
        <p className="mt-2 text-[8px] font-bold uppercase tracking-wide text-slate-400">{product.brand}</p>
        <h3 className="min-h-[30px] text-[11px] font-extrabold leading-tight text-[#0B1F4B]">{product.name}</h3>
        <p className="text-[10px] font-semibold text-amber-500">★★★★★ <span className="text-slate-400">{product.rating.toFixed(1)} ({product.reviewCount})</span></p>
        <div className="mt-1 flex items-end justify-between gap-2">
          <div>
            {offer && <p className="text-[11px] font-bold text-slate-700">{formatBRL(offer.priceInCents)}</p>}
            <p className="text-[9px] text-slate-400">{product.totalServings} doses · {offer?.store}</p>
          </div>
          <p className="rounded-lg bg-[#FFD90F] px-2 py-1 text-right text-[13px] font-extrabold leading-none text-slate-950">{formatCostPerDose(getProductCostPerDose(product))}<span className="block text-[8px] font-bold">/dose</span></p>
        </div>
      </Link>
      {offer && <a href={`/api/out/${offer.id}`} target="_blank" rel="nofollow sponsored noopener" className="mt-3 block rounded-full bg-[#F14E95] py-2 text-center text-[11px] font-extrabold text-white">Ver menor preço →</a>}
    </article>
  );
}
