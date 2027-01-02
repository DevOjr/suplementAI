import { NextResponse } from "next/server";
export async function POST(req:Request){
 const {text}=await req.json().catch(()=>({}));
 const key=process.env.GEMINI_API_KEY;
 if(!key||!text) return NextResponse.json({error:"sem chave/texto"},{status:400});
 const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${key}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:"Fale em português brasileiro, voz masculina grave, sotaque nordestino, ritmo pausado: "+String(text).slice(0,600)}]}],generationConfig:{responseModalities:["AUDIO"],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:"Charon"}}}}})});
 const d=await r.json().catch(()=>null);
 const audio=d?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
 if(!audio) return NextResponse.json({error:d?.error?.message||"TTS falhou "+r.status},{status:502});
 return NextResponse.json({audio});
}
