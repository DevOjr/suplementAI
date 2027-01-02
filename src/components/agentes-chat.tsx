"use client";
import Image from "next/image";
import Link from "next/link";
import { Check, Mic, Plus, Send, Star } from "lucide-react";
import { useState } from "react";
const agents=[
 {id:"treino",name:"Treino",tag:"Hipertrofia",desc:"Massa, força e treino pesado",img:"/images/brand/avatar-treino.png",hello:"E aí! Sou o especialista de Treino. Te ajudo com massa muscular e os melhores suplementos pra sua meta. O que você quer alcançar hoje?",answer:"Perfeito! Para hipertrofia, comece pelo básico que funciona: whey para bater a proteína do dia e creatina 3g todos os dias, com treino progressivo.",tags:["Qual whey para hipertrofia?","Preciso de creatina?","Quando tomar?","É seguro todo dia?"]},
 {id:"nutricao",name:"Nutrição",tag:"Bem-estar",desc:"Saúde, imunidade e leveza",img:"/images/brand/avatar-nutricao.png",hello:"Olá! Sou o especialista de Nutrição. Leio rótulo, fórmula e dose com você. Qual a dúvida?",answer:"Olha a porção do rótulo e quantas doses reais o pote rende. Scoop cheio nem sempre é a dose do rótulo, e whey com creatina na fórmula não é fórmula limpa.",tags:["Como ler o rótulo?","Whey concentrado ou isolado?","O que é custo por dose?","Tem açúcar escondido?"]},
 {id:"ofertas",name:"Ofertas",tag:"Economia",desc:"Menor custo por dose",img:"/images/brand/avatar-ofertas.png",hello:"Fala! Sou o especialista de Ofertas. Comparo o custo por dose real pra você não pagar caro no pote.",answer:"No catálogo atual: creatina Qualy Nutri R$ 0,20/dose, Under Labz R$ 0,21/dose e whey Leader R$ 2,63/dose contra R$ 3,59 do Profit.",tags:["Creatina mais barata?","Whey com melhor custo?","Vale pré-treino?","Comparar dois produtos"]},
];
type Msg={from:"user"|"agent";text:string;produto?:{name:string;slug:string;img:string}|null};
export function AgentesChat(){
 const [agent,setAgent]=useState(agents[0]);
 const [msgs,setMsgs]=useState<Msg[]>([{from:"agent",text:agents[0].hello}]);
 const [input,setInput]=useState("");
 function pick(a:typeof agents[0]){setAgent(a);setMsgs([{from:"agent",text:a.hello}]);}
 async function ask(q:string){if(!q.trim())return;setMsgs(m=>[...m,{from:"user",text:q}]);setInput("");try{const r=await fetch("/api/agentes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({agentId:agent.id,message:q,history:msgs.slice(-6).map(m=>m.text+(m.produto?" ["+m.produto.slug+"]":"")).join(" | ")})});const d=await r.json();setMsgs(m=>[...m,{from:"agent",text:d.reply||agent.answer,produto:d.produto}]);}catch{setMsgs(m=>[...m,{from:"agent",text:agent.answer}]);}}
 return <div>
  <div className="grid grid-cols-3 gap-[8px]">{agents.map(a=><button key={a.id} onClick={()=>pick(a)} className={`relative rounded-[18px] bg-white p-[10px] text-center shadow-sm transition active:scale-[0.97] ${agent.id===a.id?"ring-2 ring-[#ee2972]":""}`}>
   {agent.id===a.id&&<span className="absolute right-[7px] top-[7px] flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#ee2972] text-white"><Check size={11}/></span>}
   <Image src={a.img} alt={a.name} width={84} height={84} className="mx-auto h-[72px] w-[72px] rounded-full object-cover object-top"/>
   <p className="mt-[6px] text-[13px] font-extrabold text-[#091b40]">{a.name}</p>
   <span className="mt-[2px] inline-block rounded-full bg-[#fff0f6] px-[8px] py-[2px] text-[8px] font-bold text-[#ee2972]">{a.tag}</span>
   <p className="mt-[5px] min-h-[26px] text-[8.5px] leading-[11px] text-slate-500">{a.desc}</p>
   <span className={`mt-[6px] block rounded-full py-[7px] text-[9.5px] font-bold ${agent.id===a.id?"bg-[#091b40] text-white":"border border-[#dce4f0] text-[#091b40]"}`}>{agent.id===a.id?"Selecionado ✓":"Selecionar"}</span>
  </button>)}</div>
  <p className="mx-auto mt-[14px] w-fit rounded-full bg-[#e5effd] px-[12px] py-[4px] text-[9px] font-semibold text-slate-500">Hoje</p>
  <div className="mt-[10px] space-y-[10px]">{msgs.map((m,i)=>m.from==="agent"?
   <div key={i} className="flex gap-[8px]"><Image src={agent.img} alt="" width={34} height={34} className="h-[34px] w-[34px] shrink-0 rounded-full object-cover object-top ring-2 ring-emerald-400"/><div className="max-w-[84%] rounded-[18px] rounded-tl-[5px] bg-white/95 p-[13px] shadow-[0_4px_18px_rgba(18,71,208,0.10)] ring-1 ring-[#e5ecf7]"><p className="text-[11px] font-extrabold text-[#091b40]">{agent.name} <span className="float-right text-[8px] font-normal text-slate-400">agora</span></p><div className="mt-[3px] space-y-[7px] text-[12.5px] leading-[18px] text-[#24324d]">{m.text.split(/\n+/).filter(Boolean).map((par,i)=><p key={i}>{par}</p>)}</div>
   <button onClick={async()=>{const r=await fetch("/api/tts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:m.text})});const d=await r.json();if(d.audio){const a=new Audio("data:audio/wav;base64,"+d.audio);a.play();}else alert(d.error||"Áudio indisponível");}} className="mt-[7px] rounded-full bg-[#e5effd] px-[10px] py-[4px] text-[9px] font-bold text-[#1247d0]">🔊 Ouvir</button>{m.produto&&<div className="mt-[9px] flex gap-[9px] rounded-[13px] bg-[#f3f7ff] p-[9px]"><Image src={m.produto.img} alt="" width={52} height={62} className="h-[62px] w-[52px] object-contain"/><div><p className="text-[11px] font-extrabold leading-[13px]">{m.produto.name}</p><p className="flex items-center gap-[3px] text-[8.5px] text-slate-500"><Star size={10} className="fill-[#ffd90f] text-[#ffd90f]"/> preço e custo por dose reais</p><Link href={`/produtos/${m.produto.slug}`} className="mt-[5px] inline-block rounded-full bg-[#ee2972] px-[11px] py-[5px] text-[9px] font-bold text-white">Ver produto →</Link></div></div>}
   </div></div>:
   <div key={i} className="flex justify-end"><p className="max-w-[82%] rounded-[16px] rounded-br-[4px] bg-gradient-to-r from-[#ee2972] to-[#ff6aa9] px-[12px] py-[10px] text-[11.5px] leading-[16px] text-white shadow-sm">{m.text}</p></div>)}
  </div>
  <p className="mt-[16px] text-[12px] font-extrabold text-[#091b40]">Perguntas frequentes ✨</p>
  <div className="mt-[8px] flex flex-wrap gap-[7px]">{agent.tags.map(t=><button key={t} onClick={()=>ask(t)} className="rounded-full border border-[#dce4f0] bg-white px-[12px] py-[8px] text-[10px] font-semibold text-[#091b40] shadow-sm transition active:scale-95">{t} ›</button>)}</div>
  <div className="mt-[12px] flex items-center gap-[8px] rounded-full bg-white p-[6px] pl-[8px] shadow-md"><span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-[#ee2972] text-white"><Plus size={16}/></span><input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&ask(input)} placeholder="Pergunte sobre suplementos..." className="w-full bg-transparent text-[11.5px] outline-none"/><button aria-label="Falar" onClick={()=>{const SR=(window as any).SpeechRecognition||(window as any).webkitSpeechRecognition;if(!SR){alert("Microfone não suportado neste navegador");return;}const r=new SR();r.lang="pt-BR";r.onresult=(e:any)=>ask(e.results[0][0].transcript);r.start();}} className="shrink-0 text-slate-500"><Mic size={16}/></button><button aria-label="Enviar" onClick={()=>ask(input)} className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#ee2972] to-[#ff6aa9] text-white shadow transition active:scale-90"><Send size={16}/></button></div>
  <p className="mt-[8px] text-center text-[8.5px] text-slate-400">IA de consulta rápida, não é especialista humano e não tem validade legal. Sessão reinicia ao trocar de agente ou sair da página.</p>
 </div>;
}
