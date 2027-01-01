import Image from "next/image";
import { AgentesChat } from "@/components/agentes-chat";
export const metadata={title:"Espec-IA-listas"};
export default function AgentesPage(){
 return <div className="relative mx-auto min-h-screen w-full max-w-[390px] bg-gradient-to-b from-[#e0ecff] to-[#f7fbff] px-[14px] pb-[100px] pt-[10px] md:max-w-[390px] md:shadow-[0_0_60px_#1247d033]">
  <Image src="/images/logo-transparente.svg" alt="SuplementAI" width={150} height={64} className="h-[52px] w-auto object-contain"/>
  <h1 className="mt-[6px] text-[26px] font-black leading-[30px] tracking-[-0.8px] text-[#091b40]">Escolha seu agente ✨</h1>
  <span className="mt-[4px] block h-[3px] w-[46px] rounded-full bg-[#ee2972]"/>
  <p className="mt-[8px] text-[11.5px] leading-[15px] text-slate-500">Cada um tem uma especialidade<br/>para te ajudar melhor.</p>
  <p className="mt-[12px] rounded-full bg-[#fff3c4] px-[12px] py-[7px] text-center text-[9px] font-semibold text-[#7a5b00]">⚠ IA de consulta rápida · não é especialista humano · sem validade legal</p><div className="mt-[14px]"><AgentesChat/></div>
 </div>;
}
