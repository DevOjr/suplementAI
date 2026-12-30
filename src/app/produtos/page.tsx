import Image from "next/image";
export const revalidate = 60;
export default function ProdutosPage() {
  return (
    <div className="mx-auto w-full min-h-screen max-w-[390px] bg-[#f3f7ff] md:max-w-6xl">
      <Image src="/images/produtos-topo.svg" alt="" width={390} height={120} priority className="h-[120px] w-[390px] object-cover" />
    </div>
  );
}
