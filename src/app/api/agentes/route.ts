import { NextResponse } from "next/server";
import { AGENT_SKILLS, DISCLAIMER, type AgentId } from "@/lib/agentes/skills";
import { fetchProducts, getBestOffer, getProductCostPerDose } from "@/lib/catalog";
import { formatBRL, formatCostPerDose } from "@/lib/pricing";
export async function POST(req:Request){
 const {agentId,message}=await req.json().catch(()=>({}));
 const agent=AGENT_SKILLS[agentId as AgentId];
 if(!agent||!message) return NextResponse.json({error:"agentId e message obrigatórios"},{status:400});
 const products=await fetchProducts().catch(()=>[]);
 const catalogo=products.slice(0,10).map(p=>{const o=getBestOffer(p);const c=getProductCostPerDose(p);return `${p.name} (${p.brand}) ${o?formatBRL(o.priceInCents):""} ${c?formatCostPerDose(c)+"/dose":""}`;}).join("; ");
 const key=process.env.GEMINI_API_KEY;
 if(!key) return NextResponse.json({reply:`${DISCLAIMER}\n\nCatálogo atual: ${catalogo}. (IA generativa aguardando GEMINI_API_KEY no ambiente.)`});
 const prompt=`${agent.system}\n${DISCLAIMER} Deixe isso claro na primeira resposta.\nCatálogo real: ${catalogo}\nPergunta: ${String(message).slice(0,1000)}\nResponda em português, curto e prático.`;
 const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${key}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})});
 const data=await r.json().catch(()=>null);
 const reply=data?.candidates?.[0]?.content?.parts?.[0]?.text;
 return NextResponse.json({reply:reply||`${DISCLAIMER}\n\nNão consegui gerar agora (Gemini ${r.status}: ${data?.error?.message||"erro"}). Catálogo: ${catalogo}`});
}
