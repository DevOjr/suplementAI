import Image from "next/image";
export const revalidate = 60;
export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[390px] bg-[#f3f7ff] md:max-w-6xl">
      <section className="relative h-[370px] overflow-hidden bg-[#e5effd]">
        <Image src="/images/hero-figma.svg" alt="" width={390} height={370} priority className="absolute left-0 top-0 h-[370px] w-[390px]" />
      <Image src="/images/brand/logo-suplementai.svg" alt="SuplementAI" width={150} height={64} className="absolute left-[14px] top-[26px] h-[64px] w-[150px] object-contain" /><div className="absolute left-[16px] top-[133px] w-[190px]"><p className="text-[33px] font-extrabold leading-[28px] tracking-[-1.1px] text-[#091b40]">Compare o</p><p className="text-[57px] font-extrabold leading-[48px] tracking-[-2px] text-[#1247d0]">custo</p><div className="h-[10px] w-[150px]"><svg width="150" height="10" viewBox="0 0 150 10"><path d="M2 7 Q75 1 148 6" stroke="#ffd90f" strokeWidth="5" fill="none" strokeLinecap="round"/></svg></div><p className="text-[34px] font-extrabold leading-[29px] tracking-[-1px] text-[#091b40]">por dose</p></div><p className="absolute left-[17px] top-[268px] w-[150px] text-[9.6px] font-medium leading-[13px] text-[#425269]">Descubra quanto você realmente paga em cada dose e economize no seu suplemento.</p></section>
    </div>
  );
}
