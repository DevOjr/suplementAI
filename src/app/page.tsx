import Image from "next/image";
export const revalidate = 60;
export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[390px] bg-[#f3f7ff] md:max-w-6xl">
      <section className="relative h-[370px] overflow-hidden bg-[#e5effd]">
        <Image src="/images/hero-arte.svg" alt="" width={558} height={384} priority className="absolute left-[-123px] top-[-3px] h-[384px] w-[558px] max-w-none object-cover" />
      <Image src="/images/brand/logo-suplementai.svg" alt="SuplementAI" width={150} height={64} className="absolute left-[14px] top-[26px] h-[64px] w-[150px] object-contain" /><span className="absolute left-[16px] top-[98px] flex h-[30px] items-center gap-[6px] rounded-[9px] border border-[#bdd0eb] bg-white px-[8px] text-[8px] font-semibold leading-[10px] text-[#091b40] shadow-[0_2px_2px_#5f82ac30]"><span className="flex items-end gap-[1.5px]"><i className="block h-[5px] w-[2.5px] rounded bg-[#1247d0]"/><i className="block h-[8px] w-[2.5px] rounded bg-[#1247d0]"/><i className="block h-[11px] w-[2.5px] rounded bg-[#1247d0]"/></span>Mais de 120<br/>lojas comparadas</span><Image src="/images/tag32.svg" alt="até 32% mais barato" width={113} height={58} className="absolute left-[264px] top-[103px] h-[58px] w-[113px]" /><Image src="/images/tagpreco.svg" alt="R$ 0,20 por dose" width={124} height={67} className="absolute left-[249px] top-[252px] h-[67px] w-[124px]" /><span className="absolute left-[16px] top-[314px] flex h-[31px] w-[126px] items-center justify-center rounded-[11px] bg-white text-[10.1px] font-bold text-[#091b40] shadow">300g • 100 doses</span></section>
    </div>
  );
}
