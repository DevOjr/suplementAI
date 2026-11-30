import {
  generateAgentReply,
  type AgentId,
  type AgentMessage,
  type GrillingAnswers,
} from "@/lib/ai-agents";

export const runtime = "nodejs";

const AGENT_IDS = new Set<AgentId>(["nutrition", "offers", "training"]);
const GRILLING_KEYS = new Set([
  "objective",
  "level",
  "frequency",
  "equipment",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function jsonError(message: string, status: number) {
  return Response.json(
    { error: message },
    {
      status,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    },
  );
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 20_000) {
    return jsonError("A mensagem enviada excede o limite permitido.", 413);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Envie um corpo JSON válido.", 400);
  }

  if (!isRecord(body) || typeof body.agentId !== "string") {
    return jsonError("Informe um agente válido.", 400);
  }

  const agentId = body.agentId as AgentId;
  if (!AGENT_IDS.has(agentId)) {
    return jsonError("Agente não reconhecido.", 400);
  }

  if (
    !Array.isArray(body.messages) ||
    body.messages.length < 1 ||
    body.messages.length > 16
  ) {
    return jsonError("A conversa deve conter de 1 a 16 mensagens.", 400);
  }

  const messages: AgentMessage[] = [];
  for (const message of body.messages) {
    if (
      !isRecord(message) ||
      (message.role !== "user" && message.role !== "assistant") ||
      typeof message.content !== "string" ||
      message.content.trim().length === 0 ||
      message.content.length > 1200
    ) {
      return jsonError("Uma mensagem está inválida ou excede 1.200 caracteres.", 400);
    }
    messages.push({
      role: message.role,
      content: message.content.trim(),
    });
  }

  let grillingAnswers: GrillingAnswers | undefined;
  if (body.grillingAnswers !== undefined) {
    if (!isRecord(body.grillingAnswers)) {
      return jsonError("As respostas do questionário estão inválidas.", 400);
    }
    grillingAnswers = {};
    for (const [key, value] of Object.entries(body.grillingAnswers)) {
      if (
        !GRILLING_KEYS.has(key) ||
        typeof value !== "string" ||
        value.trim().length === 0 ||
        value.length > 120
      ) {
        return jsonError("Uma resposta do questionário está inválida.", 400);
      }
      grillingAnswers[key as keyof GrillingAnswers] = value.trim();
    }
  }

  try {
    const reply = await generateAgentReply({
      agentId,
      messages,
      grillingAnswers,
    });
    return Response.json(reply, {
      headers: {
        "Cache-Control": "no-store",
        "Content-Type": "application/json; charset=utf-8",
      },
    });
  } catch (error) {
    console.error("[agents/chat] Falha ao gerar resposta estruturada.", error);
    return jsonError(
      "Não foi possível responder agora. Tente novamente em instantes.",
      500,
    );
  }
}
