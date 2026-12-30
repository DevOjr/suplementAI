import Image from "next/image";
export const revalidate = 60;
export default function ProdutosPage() {
  return (
    <div className="relative mx-auto min-h-screen w-full max-w-[390px] overflow-hidden bg-[#eef3fd] md:max-w-6xl">
      <Image src="/images/mascote-produtos.svg" alt="" width={140} height={170} priority className="absolute right-0 top-0 h-auto w-[140px]" />
      <Image src="/images/logo-transparente.svg" alt="SuplementAI" width={150} height={64} className="absolute left-[14px] top-[14px] h-[64px] w-[150px] object-contain" />
    </div>
  );
}
