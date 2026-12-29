import Image from "next/image";
export const revalidate = 60;
export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[390px] bg-[#f3f7ff] md:max-w-6xl">
      <section className="relative h-[370px] overflow-hidden bg-[#e5effd]">
        <Image src="/images/hero-arte.svg" alt="" width={558} height={384} priority className="absolute left-[-123px] top-[-3px] h-[384px] w-[558px] max-w-none object-cover" />
      </section>
    </div>
  );
}
