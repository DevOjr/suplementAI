import Image from "next/image";
export const revalidate = 60;
export default function ProdutosPage() {
  return (
    <div className="mx-auto w-full min-h-screen max-w-[390px] bg-[#f3f7ff] md:max-w-6xl">
      <Image src="/images/produtos-topo.svg" alt="" width={390} height={170} priority className="h-auto w-[390px]" />
    <form action="/produtos" className="mx-[14px] -mt-[118px] flex h-[42px] items-center gap-[8px] rounded-full border border-[#dce4f0] bg-white px-[14px] shadow-sm"><span className="text-[#1247d0]">⌕</span><input name="q" placeholder="Buscar suplemento, marca..." className="w-full bg-transparent text-[12px] outline-none placeholder:text-slate-400"/><button className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-[#ffd90f] text-[13px]">⌕</button></form></div>
  );
}
