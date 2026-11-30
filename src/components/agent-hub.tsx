"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  Bot,
  Dumbbell,
  LoaderCircle,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import type { AgentId, AgentRecommendation } from "@/lib/ai-agents";
import { Button } from "@/components/ui/button";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommendations?: AgentRecommendation[];
  includesWorkoutPlan?: boolean;
}

type GrillingKey = "objective" | "level" | "frequency" | "equipment";
type GrillingAnswers = Partial<Record<GrillingKey, string>>;

const AGENTS: {
  id: AgentId;
  name: string;
  focus: string;
  image: string;
  imageAlt: string;
  icon: typeof Sparkles;
}[] = [
  {
    id: "nutrition",
    name: "Nutrição & Suplementação",
    focus: "Ingredientes, rótulos e evidência",
    image: "/images/brand/mascote-cientista.png",
    imageAlt: "Ilustração do mascote cientista do SuplementAI",
    icon: Sparkles,
  },
  {
    id: "offers",
    name: "Preço & Custo por Dose",
    focus: "Comparação com dados do catálogo",
    image: "/images/brand/mascote-ofertas.png",
    imageAlt: "Ilustração do mascote de ofertas do SuplementAI",
    icon: MessageCircle,
  },
  {
    id: "training",
    name: "Consultor de Treino",
    focus: "Estrutura educativa de treino",
    image: "/images/brand/mascote-coach.png",
    imageAlt: "Ilustração do mascote de treino do SuplementAI",
    icon: Dumbbell,
  },
];

const QUICK_PROMPTS: Partial<Record<AgentId, string[]>> = {
  nutrition: [
    "O que a evidência diz sobre creatina?",
    "Como comparar whey pelo rótulo?",
    "O que observar em um ômega 3?",
  ],
  offers: [
    "Qual creatina tem menor custo por dose?",
    "Compare whey e refil do catálogo",
    "Como avaliar o custo por dose?",
  ],
};

const GRILLING_QUESTIONS: {
  key: GrillingKey;
  prompt: string;
  options: string[];
}[] = [
  {
    key: "objective",
    prompt: "Qual é seu objetivo principal?",
    options: [
      "Hipertrofia",
      "Emagrecimento/Definição",
      "Força/Performance",
      "Condicionamento",
    ],
  },
  {
    key: "level",
    prompt: "Como descreve sua experiência?",
    options: ["Iniciante", "Intermediário", "Avançado"],
  },
  {
    key: "frequency",
    prompt: "Quantos dias por semana pretende treinar?",
    options: ["3x", "4x", "5x ou mais"],
  },
  {
    key: "equipment",
    prompt: "Onde e com quais equipamentos?",
    options: ["Academia completa", "Condomínio/Halteres", "Em casa"],
  },
];

const TRAINING_NOTICE =
  "Aviso: Sugestão educativa gerada por IA. Não substitui prescrição individualizada — valide os exercícios, séries e cargas com um Profissional de Educação Física (CREF) ou médico.";

const EMPTY_HISTORIES: Record<AgentId, ChatMessage[]> = {
  nutrition: [],
  offers: [],
  training: [],
};

function RecommendationCard({
  product,
}: {
  product: AgentRecommendation;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4">
      <h4 className="text-sm font-extrabold text-slate-950">
        {product.name}
      </h4>
      <p className="mt-1 text-xs text-slate-500">{product.brand}</p>
      <p className="mt-3 text-lg font-black tabular-nums text-slate-950">
        {product.costPerDose}
        <span className="ml-1 text-xs font-semibold text-slate-500">/ dose</span>
      </p>
      <p className="text-xs text-slate-600">
        Porção de {product.servingSizeDesc} · pote {product.totalPrice}
      </p>
      <p className="mt-2 text-[11px] text-slate-500">
        Oferta cadastrada em {product.store} · coleta {product.collectedAt}
      </p>
      <Link
        href={`/produtos/${product.slug}`}
        className="mt-3 inline-flex min-h-10 items-center gap-1 text-sm font-bold text-[#2F64D6] hover:underline"
      >
        Ver ficha e ofertas
        <ArrowRight className="h-4 w-4" />
      </Link>
    </article>
  );
}

export function AgentHub() {
  const [activeAgent, setActiveAgent] = useState<AgentId>("nutrition");
  const [histories, setHistories] =
    useState<Record<AgentId, ChatMessage[]>>(EMPTY_HISTORIES);
  const [grillingAnswers, setGrillingAnswers] = useState<GrillingAnswers>({});
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const active = AGENTS.find((agent) => agent.id === activeAgent) ?? AGENTS[0];
  const history = histories[activeAgent];
  const completedGrilling = Object.keys(grillingAnswers).length === 4;
  const currentQuestion = useMemo(
    () => GRILLING_QUESTIONS[Object.keys(grillingAnswers).length],
    [grillingAnswers],
  );

  async function sendMessage(
    content: string,
    answers: GrillingAnswers = grillingAnswers,
  ) {
    const text = content.trim();
    if (!text || pending) return;

    const current = histories[activeAgent];
    const userMessage: ChatMessage = { role: "user", content: text };
    const nextHistory = [...current, userMessage];
    setHistories((previous) => ({
      ...previous,
      [activeAgent]: nextHistory,
    }));
    setDraft("");
    setPending(true);

    try {
      const response = await fetch("/api/agents/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agentId: activeAgent,
          messages: nextHistory.slice(-16).map(({ role, content: messageContent }) => ({
            role,
            content: messageContent,
          })),
          grillingAnswers: activeAgent === "training" ? answers : undefined,
        }),
      });
      const data = (await response.json()) as {
        reply?: string;
        recommendations?: AgentRecommendation[];
        includesWorkoutPlan?: boolean;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(data.error || "Não foi possível obter uma resposta.");
      }

      setHistories((previous) => ({
        ...previous,
        [activeAgent]: [
          ...nextHistory,
          {
            role: "assistant",
            content: data.reply!,
            recommendations: data.recommendations,
            includesWorkoutPlan: data.includesWorkoutPlan,
          },
        ],
      }));
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Não foi possível conectar agora. Tente novamente.";
      setHistories((previous) => ({
        ...previous,
        [activeAgent]: [
          ...nextHistory,
          { role: "assistant", content: message },
        ],
      }));
    } finally {
      setPending(false);
    }
  }

  function chooseGrillingAnswer(value: string) {
    if (!currentQuestion) return;
    const nextAnswers = { ...grillingAnswers, [currentQuestion.key]: value };
    setGrillingAnswers(nextAnswers);
    if (Object.keys(nextAnswers).length === GRILLING_QUESTIONS.length) {
      void sendMessage("Monte minha sugestão educativa de divisão de treino.", nextAnswers);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = draft.trim();
    if (!message) return;

    if (activeAgent === "training" && currentQuestion) {
      chooseGrillingAnswer(message);
      setDraft("");
      return;
    }

    void sendMessage(message);
  }

  function selectAgent(agentId: AgentId) {
    setActiveAgent(agentId);
    setDraft("");
  }

  return (
    <section className="container space-y-6 py-8 sm:py-12">
      <div className="max-w-3xl space-y-3">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#70D1FE] bg-[#70D1FE]/20 px-3 py-1 text-xs font-bold text-slate-800">
          <Bot className="h-4 w-4 text-[#2F64D6]" />
          Central de especialistas
        </p>
        <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Suporte especializado para comparar e planejar
        </h1>
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
          Converse sobre suplementação, consulte produtos do catálogo ou monte
          uma estrutura geral de treino. As respostas atuais usam um motor
          estruturado local, sem enviar suas mensagens a serviços externos.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <nav
          aria-label="Agentes especialistas"
          className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible"
        >
          {AGENTS.map((agent) => {
            const Icon = agent.icon;
            const selected = agent.id === activeAgent;
            return (
              <button
                key={agent.id}
                type="button"
                aria-pressed={selected}
                onClick={() => selectAgent(agent.id)}
                className={`flex min-w-64 flex-1 items-center gap-3 rounded-2xl border p-3 text-left transition-colors lg:min-w-0 ${
                  selected
                    ? "border-[#2F64D6]/30 bg-[#2F64D6]/5"
                    : "border-slate-200/80 bg-white hover:bg-slate-50"
                }`}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white">
                  <Image
                    src={agent.image}
                    alt={agent.imageAlt}
                    width={48}
                    height={48}
                    sizes="48px"
                    className="h-11 w-11 object-contain mix-blend-multiply contrast-[1.05]"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-extrabold leading-tight text-slate-950">
                    {agent.name}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    {agent.focus}
                  </span>
                </span>
                <Icon className="hidden h-4 w-4 shrink-0 text-[#2F64D6] lg:block" />
              </button>
            );
          })}
        </nav>

        <section
          role="region"
          aria-live="off"
          aria-label={active.name}
          className="flex min-h-[36rem] flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)]"
        >
          <header className="flex items-center gap-3 border-b border-slate-200/80 p-4 sm:p-5">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white">
              <Image
                src={active.image}
                alt=""
                width={56}
                height={56}
                sizes="56px"
                className="h-14 w-14 object-contain mix-blend-multiply contrast-[1.05]"
              />
            </span>
            <div className="min-w-0">
              <h2 className="font-extrabold text-slate-950">{active.name}</h2>
              <p className="text-xs text-slate-500">{active.focus}</p>
            </div>
          </header>

          {activeAgent === "training" && (
            <div className="mx-4 mt-4 flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 sm:mx-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" />
              <p className="text-xs font-medium leading-relaxed text-amber-950 sm:text-sm">
                {TRAINING_NOTICE}
              </p>
            </div>
          )}

          {activeAgent === "training" && completedGrilling && (
            <div className="px-4 pt-3 text-right sm:px-5">
              <button
                type="button"
                onClick={() => setGrillingAnswers({})}
                className="min-h-10 text-xs font-bold text-[#2F64D6] underline-offset-4 hover:underline"
              >
                Refazer perguntas
              </button>
            </div>
          )}

          <div
            className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5"
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-label="Conversa com o agente"
          >
            {history.length === 0 && (
              <div className="rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
                {activeAgent === "nutrition" &&
                  "Pergunte sobre ingredientes, dosagens estudadas, leitura de rótulo e segurança geral. Para uma recomendação individual, procure um nutricionista ou médico."}
                {activeAgent === "offers" &&
                  "Peça uma comparação por custo por dose ou consulte opções do catálogo. Os preços e disponibilidade podem mudar; confira a ficha do produto."}
                {activeAgent === "training" &&
                  "Responda a quatro perguntas rápidas para receber uma estrutura geral de treino. O questionário é opcional e você pode digitar uma resposta."}
              </div>
            )}

            {history.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[95%] rounded-2xl p-4 text-sm leading-relaxed sm:max-w-[88%] ${
                  message.role === "user"
                    ? "ml-auto bg-[#2F64D6] text-white"
                    : "bg-slate-50 text-slate-700"
                }`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
                {message.recommendations && (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {message.recommendations.map((product) => (
                      <RecommendationCard key={product.slug} product={product} />
                    ))}
                  </div>
                )}
                {message.role === "assistant" && message.includesWorkoutPlan && (
                  <p className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs font-semibold leading-relaxed text-amber-950">
                    {TRAINING_NOTICE}
                  </p>
                )}
              </div>
            ))}
            {pending && (
              <div
                className="flex items-center gap-2 text-sm text-slate-500"
                role="status"
              >
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Preparando resposta…
              </div>
            )}
          </div>

          {activeAgent === "training" && currentQuestion && (
            <div className="border-t border-slate-200/80 bg-slate-50/70 p-4 sm:p-5">
              <p className="mb-3 text-sm font-bold text-slate-900">
                Pergunta {Object.keys(grillingAnswers).length + 1} de 4:{" "}
                {currentQuestion.prompt}
              </p>
              <div className="flex flex-wrap gap-2">
                {currentQuestion.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => chooseGrillingAnswer(option)}
                    className="min-h-10 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#2F64D6] hover:text-[#2F64D6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F64D6]"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {(activeAgent !== "training" || completedGrilling) &&
            QUICK_PROMPTS[activeAgent] && (
              <div className="flex flex-wrap gap-2 border-t border-slate-200/80 px-4 pt-4 sm:px-5">
                {QUICK_PROMPTS[activeAgent]?.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={pending}
                    onClick={() => void sendMessage(prompt)}
                    className="min-h-9 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#2F64D6]/40 hover:text-[#2F64D6] disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

          <form
            onSubmit={handleSubmit}
            className="flex items-end gap-2 border-t border-slate-200/80 p-4 sm:p-5"
          >
            <label className="sr-only" htmlFor="agent-message">
              {currentQuestion && activeAgent === "training"
                ? "Digite sua resposta para a pergunta de treino"
                : `Mensagem para ${active.name}`}
            </label>
            <textarea
              id="agent-message"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" &&
                  !event.shiftKey &&
                  !event.nativeEvent.isComposing
                ) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
              rows={2}
              maxLength={1200}
              placeholder={
                currentQuestion && activeAgent === "training"
                  ? "Ou digite sua resposta..."
                  : "Escreva sua pergunta..."
              }
              className="min-h-12 flex-1 resize-y rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#2F64D6] focus:ring-2 focus:ring-[#2F64D6]/15"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!draft.trim() || pending}
              aria-label={
                currentQuestion && activeAgent === "training"
                  ? "Enviar resposta"
                  : "Enviar mensagem"
              }
              className="h-12 w-12 shrink-0"
            >
              {pending ? (
                <LoaderCircle className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </form>
          <p className="px-4 pb-4 text-[11px] leading-relaxed text-slate-500 sm:px-5">
            Respostas geradas por regras estruturadas, sem modelo externo
            conectado. Não compartilhe dados pessoais ou informações de saúde
            identificáveis.
          </p>
        </section>
      </div>
    </section>
  );
}
