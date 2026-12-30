import Image from "next/image";
export const revalidate = 60;
export default function ProdutosPage() {
  return (
    <div className="relative mx-auto min-h-screen w-full max-w-[140px] overflow-hidden bg-[#f3f7ff] md:max-w-6xl">
      <Image src="/images/mascote-produtos.svg" alt="" width={140} height={170} priority className="absolute right-0 top-0 h-auto w-[140px]" />
      <Image src="/images/logo-transparente.svg" alt="SuplementAI" width={150} height={64} className="absolute left-[14px] top-[14px] h-[64px] w-[150px] object-contain" />
      <form action="/produtos" className="absolute left-[14px] top-[86px] flex h-[42px] w-[300px] items-center gap-[8px] rounded-full border border-[#dce4f0] bg-white px-[14px] shadow-sm"><span className="text-[#1247d0]">⌕</span><input name="q" placeholder="Buscar suplemento, marca..." className="w-full bg-transparent text-[12px] outline-none placeholder:text-slate-400"/><button className="flex h-[28px] w-[36px] shrink-0 items-center justify-center rounded-[9px] bg-[#ffd90f] text-[13px]">⇅</button></form>
    </div>
  );
}
