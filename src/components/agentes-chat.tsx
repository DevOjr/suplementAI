"use client";
import { Bot, Dumbbell, FlaskConical, Send, Wallet } from "lucide-react";
import { useState } from "react";
const agents=[
 {id:"dose",name:"Dra. Dose",role:"Custo por dose",icon:Wallet,color:"#1247d0",hello:"Oi! Eu comparo o custo por dose real dos produtos do catálogo. Pergunta qual creatina ou whey vale mais a pena.",answer:"Pelo catálogo atual, olha sempre o custo por dose: creatina Qualy Nutri sai R$ 0,20/dose e Under Labz R$ 0,21/dose. Whey Leader sai R$ 2,63/dose contra R$ 3,59 do Profit. Quer que eu compare alguma categoria específica?"},
 {id:"formula",name:"Prof. Fórmula",role:"Rótulo e fórmula",icon:FlaskConical,color:"#ee2972",hello:"Eu leio rótulo e fórmula: dose, porção e o que vem junto no pote. Manda tua dúvida.",answer:"Regra rápida: confira a porção do rótulo, quantas doses reais o pote rende e se a fórmula traz extras como creatina ou taurina no whey. Dose do scoop nem sempre é a dose do rótulo."},
 {id:"treino",name:"Coach Shape",role:"Treino e uso",icon:Dumbbell,color:"#e0b900",hello:"Eu ajudo no uso prático: quando tomar, quanto e como encaixar na rotina.",answer:"Creatina é uso diário, 3g por dia, em qualquer horário, com constância. Whey entra para bater a proteína do dia. Pré-treino, 20 a 30 minutos antes, sem exagerar na cafeína à noite."},
];
type Msg={from:"user"|"agent";text:string};
export function AgentesChat(){
 const [agent,setAgent]=useState(agents[0]);
 const [msgs,setMsgs]=useState<Msg[]>([{from:"agent",text:agents[0].hello}]);
 const [input,setInput]=useState("");
 function pick(a:typeof agents[0]){setAgent(a);setMsgs([{from:"agent",text:a.hello}]);}
 function send(){const q=input.trim();if(!q)return;setMsgs(m=>[...m,{from:"user",text:q},{from:"agent",text:agent.answer}]);setInput("");}
 return <div>
  <div className="grid grid-cols-3 gap-[8px]">{agents.map(a=>{const Icon=a.icon;return <button key={a.id} onClick={()=>pick(a)} className={`rounded-[16px] p-[11px] text-left shadow-sm transition active:scale-[0.97] ${agent.id===a.id?"bg-[#091b40] text-white":"bg-white text-[#091b40]"}`}><span className="flex h-[34px] w-[34px] items-center justify-center rounded-full text-white" style={{background:a.color}}><Icon size={17}/></span><p className="mt-[7px] text-[11px] font-extrabold leading-[13px]">{a.name}</p><p className={`text-[8.5px] ${agent.id===a.id?"text-white/70":"text-slate-500"}`}>{a.role}</p></button>})}</div>
  <div className="mt-[12px] min-h-[300px] space-y-[9px] rounded-[18px] bg-white p-[13px] shadow-sm">{msgs.map((m,i)=><div key={i} className={`flex ${m.from==="user"?"justify-end":"justify-start"}`}><p className={`max-w-[82%] rounded-[15px] px-[12px] py-[9px] text-[11.5px] leading-[16px] ${m.from==="user"?"rounded-br-[4px] bg-[#1247d0] text-white":"rounded-bl-[4px] bg-[#f3f7ff] text-[#091b40]"}`}>{m.text}</p></div>)}</div>
  <div className="mt-[10px] flex items-center gap-[8px] rounded-full bg-white p-[6px] pl-[14px] shadow-sm"><Bot size={16} className="shrink-0 text-[#1247d0]"/><input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder={`Pergunte para ${agent.name}...`} className="w-full bg-transparent text-[11.5px] outline-none"/><button aria-label="Enviar" onClick={send} className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#ee2972] text-white transition active:scale-90"><Send size={15}/></button></div>
  <p className="mt-[8px] text-center text-[8.5px] text-slate-400">Sessão única de dúvidas. Não substitui orientação profissional de saúde.</p>
 </div>;
}
