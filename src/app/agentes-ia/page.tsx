import Image from "next/image";
import { Sparkles } from "lucide-react";
import { AgentesChat } from "@/components/agentes-chat";
export const metadata={title:"Espec-IA-listas"};
export default function AgentesPage(){
 return <div className="relative mx-auto min-h-screen w-full max-w-[390px] bg-[#f3f7ff] px-[14px] pb-[100px] pt-[14px] md:max-w-[390px] md:shadow-[0_0_60px_#1247d033]">
  <div className="relative -mx-[14px] -mt-[14px] h-[92px] overflow-hidden bg-[#e5effd]"><Image src="/images/header-comparador.svg" alt="" width={390} height={136} className="absolute inset-0 h-full w-full object-cover"/><div className="relative px-[14px] pt-[14px]"><Image src="/images/logo-transparente.svg" alt="SuplementAI" width={130} height={55} className="h-[42px] w-auto object-contain"/></div></div>
  <span className="mt-[14px] inline-flex items-center gap-[5px] rounded-full bg-[#fff3c4] px-[10px] py-[6px] text-[9px] font-bold"><Sparkles size={12} className="text-[#f14e95]"/>3 especialistas de IA</span>
  <h1 className="mt-[8px] text-[30px] font-black leading-[32px] tracking-[-1px] text-[#091b40]">Espec-<span className="text-[#ee2972]">IA</span>-listas</h1>
  <p className="mt-[4px] text-[10.5px] leading-[14px] text-slate-500">Escolha um especialista e tire sua dúvida sobre custo por dose, fórmula ou uso na rotina.</p>
  <div className="mt-[14px]"><AgentesChat/></div>
 </div>;
}
