import Image from "next/image";
export const revalidate = 60;
export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[390px] bg-[#f3f7ff] md:max-w-6xl">
      <section className="relative h-[370px] overflow-hidden bg-[#e5effd]">
        <Image src="/images/hero-arte.svg" alt="" width={558} height={384} priority className="absolute left-[-123px] top-[-3px] h-[384px] w-[558px] max-w-none object-cover" />
      <Image src="/images/brand/logo-suplementai.svg" alt="SuplementAI" width={150} height={64} className="absolute left-[14px] top-[26px] h-[64px] w-[150px] object-contain" /><span className="absolute left-[16px] top-[98px] flex h-[30px] items-center gap-[6px] rounded-[9px] border border-[#bdd0eb] bg-white px-[8px] text-[8px] font-semibold leading-[10px] text-[#091b40] shadow-[0_2px_2px_#5f82ac30]"><span className="flex items-end gap-[1.5px]"><i className="block h-[5px] w-[2.5px] rounded bg-[#1247d0]"/><i className="block h-[8px] w-[2.5px] rounded bg-[#1247d0]"/><i className="block h-[11px] w-[2.5px] rounded bg-[#1247d0]"/></span>Mais de 120<br/>lojas comparadas</span><Image src="/images/tag32.svg" alt="até 32% mais barato" width={113} height={58} className="absolute left-[264px] top-[103px] h-auto w-[113px]" /><Image src="/images/tagpreco.svg" alt="R$ 0,20 por dose" width={124} height={67} className="absolute left-[249px] top-[252px] h-auto w-[124px]" /><span className="absolute left-[16px] top-[314px] flex h-[31px] w-[126px] items-center justify-center rounded-[11px] bg-white text-[10.1px] font-bold text-[#091b40] shadow">300g • 100 doses</span><div className="absolute left-[16px] top-[133px] w-[190px]"><p className="text-[33px] font-extrabold leading-none tracking-[-1.1px] text-[#091b40]">Compare o</p><p className="text-[57px] font-extrabold leading-none tracking-[-2px] text-[#1247d0]">custo</p><svg width="150" height="10" viewBox="0 0 150 10"><path d="M2 7 Q75 1 148 6" stroke="#ffd90f" strokeWidth="5" fill="none" strokeLinecap="round"/></svg><p className="text-[34px] font-extrabold leading-none tracking-[-1px] text-[#091b40]">por dose</p></div></section>
    </div>
  );
}
