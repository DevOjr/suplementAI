import { NextResponse } from "next/server";
import { AGENT_SKILLS, AGENT_ATTRIBUTES, DISCLAIMER, type AgentId } from "@/lib/agentes/skills";
import { fetchProducts, getBestOffer, getProductCostPerDose } from "@/lib/catalog";
import { formatBRL, formatCostPerDose } from "@/lib/pricing";
export async function POST(req:Request){
 const {agentId,message,history}=await req.json().catch(()=>({}));
 const agent=AGENT_SKILLS[agentId as AgentId];
 if(!agent||!message) return NextResponse.json({error:"agentId e message obrigatórios"},{status:400});
 const products=await fetchProducts().catch(()=>[]);
 const catalogo=products.slice(0,10).map(p=>{const o=getBestOffer(p);const c=getProductCostPerDose(p);return `${p.name} (${p.brand}) ${o?formatBRL(o.priceInCents):""} ${formatCostPerDose(c)}/dose link /produtos/${p.slug}`;}).join("; ");
 const q=String(message).toLowerCase();
 const hist=String(history||"").toLowerCase();
 const sorted=[...products].sort((a,b)=>getProductCostPerDose(a)-getProductCostPerDose(b));
 const fresh=sorted.filter(p=>!hist.includes(p.slug));
 const pool=/outro|outra|não gostei|nao gostei|diferente/.test(q)&&fresh.length?fresh:sorted;
 const cat=q.includes("whey")?"whey-protein":q.includes("creatina")?"creatina":(q.includes("pré")||q.includes("pre-treino"))?"pre-treino":hist.includes("whey")?"whey-protein":hist.includes("creatina")?"creatina":null;
 const catPool=cat?pool.filter(p=>p.categorySlug===cat):pool;
 const byName=catPool.find(p=>q.includes(p.brand.toLowerCase()));
 const rec=byName||catPool[0]||pool[0];
 const querProduto=/creatina|whey|pré|pre-treino|preço|preco|barat|custo|link|comprar|produto|outro|outra|oferta|compar/.test(q);const produto=querProduto&&rec?{name:rec.name,slug:rec.slug,img:rec.imageUrl||""}:null;
 const key=process.env.GEMINI_API_KEY;
 if(!key) return NextResponse.json({produto,reply:`${DISCLAIMER}\n\nCatálogo atual: ${catalogo}.`});
 const attrs=Object.entries(AGENT_ATTRIBUTES[agentId as AgentId]).map(([k,v])=>k+" "+v+"%").join(", ");const prompt=`${agent.system}\nAtributos reguláveis: ${attrs}.\nNão repita aviso de IA. Catálogo real: ${catalogo}\nHistórico: ${String(history||"").slice(0,800)}\nPergunta: ${String(message).slice(0,1000)}\nPROIBIDO mencionar produto, preço ou link se a pergunta não pedir produto/preço/link; se sugerir, fale só deste, com link: ${rec?rec.name+" /produtos/"+rec.slug:""}\nPortuguês, curto.`;
 const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${key}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{maxOutputTokens:220,temperature:0.6}})});
 const data=await r.json().catch(()=>null);
 const reply=data?.candidates?.[0]?.content?.parts?.[0]?.text?.replace(/\*+/g,"").replace(/^#+\s*/gm,"");
 return NextResponse.json({produto,reply:reply||`${DISCLAIMER}\n\nNão consegui gerar agora.`});
}
