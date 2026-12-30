import Image from "next/image";
export const revalidate = 60;
export default function ProdutosPage() {
  return (
    <div className="relative mx-auto min-h-screen w-full max-w-[390px] overflow-hidden bg-[#eef3fd] md:max-w-6xl">
      <Image src="/images/mascote-novo.svg" alt="" width={390} height={255} priority className="absolute right-0 top-0 h-auto w-[390px]" />
      <Image src="/images/logo-transparente.svg" alt="SuplementAI" width={150} height={64} className="absolute left-[14px] top-[14px] h-[64px] w-[150px] object-contain" />
    <form action="/produtos" className="absolute left-[14px] top-[216px] flex h-[44px] w-[362px] items-center gap-[8px] rounded-full border border-[#dce4f0] bg-white/95 px-[14px] shadow-[0_4px_14px_#1247d01a] backdrop-blur"><span className="text-[#1247d0]">⌕</span><input name="q" placeholder="Buscar suplemento, marca..." className="w-full bg-transparent text-[12px] outline-none placeholder:text-slate-400"/><button className="flex h-[28px] w-[36px] shrink-0 items-center justify-center rounded-[9px] bg-[#ffd90f] text-[13px]">⇅</button></form></div>
  );
}
