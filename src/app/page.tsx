import Image from "next/image";
export const revalidate = 60;
export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[390px] bg-[#f3f7ff] md:max-w-6xl">
      <section className="relative h-[370px] overflow-hidden bg-[#e5effd]">
        <Image src="/images/hero-figma.svg" alt="" width={390} height={370} priority className="absolute left-0 top-0 h-[370px] w-[390px]" />
      <Image src="/images/brand/logo-suplementai.svg" alt="SuplementAI" width={150} height={64} className="absolute left-[14px] top-[26px] h-[64px] w-[150px] object-contain" />Mais de 120<br/>lojas comparadas</span></section>
    </div>
  );
}
