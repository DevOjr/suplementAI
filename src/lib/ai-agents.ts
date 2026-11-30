import { fetchProducts } from "@/lib/catalog";
import { calculateCostPerDose, formatBRL } from "@/lib/pricing";
import type { Product } from "@/types/supplement";

export type AgentId = "nutrition" | "offers" | "training";
export type AgentMessage = {
  role: "user" | "assistant";
  content: string;
};
export type GrillingAnswers = Partial<
  Record<"objective" | "level" | "frequency" | "equipment", string>
>;

export interface AgentRecommendation {
  slug: string;
  name: string;
  brand: string;
  costPerDose: string;
  servingSizeDesc: string;
  totalPrice: string;
  store: string;
  collectedAt: string;
}

export interface AgentReply {
  reply: string;
  recommendations?: AgentRecommendation[];
  includesWorkoutPlan?: boolean;
  mode: "structured";
}

const lastUserMessage = (messages: AgentMessage[]) =>
  messages.filter((message) => message.role === "user").at(-1)?.content.trim() ?? "";

function nutritionReply(question: string): string {
  const text = question.toLocaleLowerCase("pt-BR");

  if (/creatina/.test(text)) {
    return [
      "A creatina monohidratada é uma das formas mais estudadas para apoiar força e esforços repetidos de alta intensidade. Para adultos saudáveis, protocolos de pesquisa costumam usar 3 a 5 g por dia; a consistência importa mais do que um horário específico.",
      "A resposta individual varia. Pessoas com condição renal, em uso de medicamentos, gestantes ou menores de idade devem conversar com um profissional de saúde antes de usar. Confira no rótulo se a porção é de creatina monohidratada e não confunda tamanho do dosador com dose.",
    ].join("\n\n");
  }

  if (/whey|prote[ií]na/.test(text)) {
    return [
      "Whey é uma fonte prática de proteína, não uma exigência para ganhar massa. O que mais importa é a ingestão total diária, a qualidade da alimentação e o treino; o suplemento pode ajudar quando a rotina dificulta atingir a necessidade individual.",
      "Compare a quantidade de proteína por porção no rótulo, e não apenas os gramas de pó. A necessidade varia com saúde, idade, rotina e objetivo; um nutricionista pode definir uma meta adequada.",
    ].join("\n\n");
  }

  if (/omega|ômega|epa|dha/.test(text)) {
    return [
      "No ômega 3, compare a soma de EPA e DHA por porção, não apenas o peso total de óleo de peixe. A composição pode variar bastante entre marcas e apresentações.",
      "Suplementação não substitui uma avaliação clínica ou uma alimentação adequada. Quem usa anticoagulantes, tem cirurgia prevista ou condição de saúde deve consultar um profissional antes de iniciar.",
    ].join("\n\n");
  }

  if (/pr[eé][- ]?treino|cafe[ií]na|hor[aá]rio/.test(text)) {
    return [
      "Pré-treinos variam muito em ingredientes e concentração. Leia a quantidade por porção de cada ativo, observe a presença de cafeína e evite combinar produtos estimulantes sem orientação.",
      "O horário não compensa sono insuficiente, e estimulantes podem afetar sono, pressão ou ansiedade. Pessoas sensíveis, menores de idade, gestantes ou quem usa medicamentos devem buscar orientação profissional.",
    ].join("\n\n");
  }

  return [
    "Posso ajudar com creatina, whey, pré-treino e ômega 3 usando informação geral sobre ingredientes, rótulos e evidência disponível. Para começar, diga qual suplemento ou ingrediente quer entender.",
    "As informações são educativas e não substituem avaliação individual. Dose e segurança dependem do contexto de saúde, alimentação e medicamentos.",
  ].join("\n\n");
}

function bestOffer(product: Product) {
  const available = product.offers.filter((offer) => offer.inStock);
  return [...(available.length ? available : product.offers)].sort(
    (a, b) => a.priceInCents - b.priceInCents,
  )[0];
}

async function offersReply(question: string): Promise<AgentReply> {
  const products = await fetchProducts();
  const term = question.toLocaleLowerCase("pt-BR");
  const matching = products.filter((product) => {
    const haystack =
      `${product.name} ${product.brand} ${product.categorySlug} ${product.description}`.toLocaleLowerCase(
        "pt-BR",
      );
    return (
      !term.trim() ||
      haystack.split(/\s+/).some((word) => word.length > 3 && term.includes(word)) ||
      (term.includes("refil") && /refil/.test(haystack)) ||
      (term.includes("pote") && !/refil/.test(haystack))
    );
  });
  const candidates = matching.length ? matching : products;
  const ranked = candidates
    .flatMap((product) => {
      const offer = bestOffer(product);
      if (!offer) return [];
      return [{
        product,
        offer,
        costPerDose: calculateCostPerDose(
          offer.priceInCents,
          product.totalServings,
        ),
      }];
    })
    .sort((a, b) => a.costPerDose - b.costPerDose)
    .slice(0, 3);

  if (!ranked.length) {
    return {
      reply:
        "Ainda não há ofertas cadastradas para comparar. Consulte novamente quando o catálogo tiver dados disponíveis.",
      mode: "structured",
    };
  }

  const recommendations = ranked.map(({ product, offer, costPerDose }) => ({
    slug: product.slug,
    name: product.name,
    brand: product.brand,
    costPerDose: formatBRL(costPerDose),
    servingSizeDesc: product.servingSizeDesc,
    totalPrice: formatBRL(offer.priceInCents),
    store: offer.store,
    collectedAt: offer.collectedAt,
  }));

  return {
    reply:
      "Comparei os produtos encontrados no catálogo pela melhor oferta cadastrada e pelo número de porções informado. O custo por dose é preço da oferta ÷ porções; confira a data de coleta e a disponibilidade na ficha antes de decidir. Os dados do catálogo podem ser demonstrativos.",
    recommendations,
    mode: "structured",
  };
}

const exerciseSets: Record<
  string,
  { name: string; sets: string; reps: string; rest: string }[]
> = {
  complete: [
    { name: "Agachamento goblet", sets: "3", reps: "8–12", rest: "90 s" },
    { name: "Flexão inclinada", sets: "3", reps: "8–12", rest: "90 s" },
    { name: "Remada unilateral com halter", sets: "3", reps: "10–12", rest: "90 s" },
    { name: "Levantamento terra romeno com halteres", sets: "3", reps: "8–12", rest: "120 s" },
    { name: "Prancha", sets: "3", reps: "20–40 s", rest: "60 s" },
  ],
  upper: [
    { name: "Supino com halteres", sets: "3", reps: "8–12", rest: "90 s" },
    { name: "Remada sentada ou unilateral", sets: "3", reps: "8–12", rest: "90 s" },
    { name: "Desenvolvimento com halteres", sets: "3", reps: "8–12", rest: "90 s" },
    { name: "Puxada na frente ou remada com elástico", sets: "3", reps: "10–12", rest: "90 s" },
    { name: "Rosca e extensão de tríceps", sets: "2", reps: "10–15", rest: "60 s" },
  ],
  lower: [
    { name: "Agachamento goblet ou livre", sets: "3", reps: "8–12", rest: "120 s" },
    { name: "Levantamento terra romeno", sets: "3", reps: "8–12", rest: "120 s" },
    { name: "Avanço ou passada", sets: "3", reps: "8–10 por lado", rest: "90 s" },
    { name: "Elevação de panturrilha", sets: "3", reps: "10–15", rest: "60 s" },
    { name: "Dead bug", sets: "3", reps: "8–12 por lado", rest: "60 s" },
  ],
  push: [
    { name: "Supino ou flexão", sets: "3", reps: "8–12", rest: "90 s" },
    { name: "Desenvolvimento de ombros", sets: "3", reps: "8–12", rest: "90 s" },
    { name: "Elevação lateral", sets: "2", reps: "12–15", rest: "60 s" },
    { name: "Tríceps na polia ou com halter", sets: "2", reps: "10–15", rest: "60 s" },
  ],
  pull: [
    { name: "Puxada ou remada com elástico", sets: "3", reps: "8–12", rest: "90 s" },
    { name: "Remada unilateral", sets: "3", reps: "8–12", rest: "90 s" },
    { name: "Face pull ou abertura com elástico", sets: "2", reps: "12–15", rest: "60 s" },
    { name: "Rosca de bíceps", sets: "2", reps: "10–15", rest: "60 s" },
  ],
  legs: [
    { name: "Agachamento", sets: "3", reps: "8–12", rest: "120 s" },
    { name: "Elevação pélvica", sets: "3", reps: "8–12", rest: "90 s" },
    { name: "Levantamento terra romeno", sets: "3", reps: "8–12", rest: "120 s" },
    { name: "Afundo ou passada", sets: "2", reps: "8–10 por lado", rest: "90 s" },
  ],
};

function adaptExercises(
  exercises: typeof exerciseSets.complete,
  equipment: string,
) {
  if (/em casa/i.test(equipment)) {
    return exercises.map((exercise) => ({
      ...exercise,
      name: exercise.name
        .replace("Agachamento goblet ou livre", "Agachamento com peso corporal")
        .replace("Agachamento goblet", "Agachamento com peso corporal")
        .replace("Flexão ou supino com halteres", "Flexão inclinada")
        .replace("Supino com halteres", "Flexão inclinada")
        .replace("Supino ou flexão", "Flexão inclinada")
        .replace("Remada unilateral com halter", "Superman com retração escapular")
        .replace("Remada sentada ou unilateral", "Superman com retração escapular")
        .replace(
          "Puxada na frente ou remada com elástico",
          "Elevação Y-T-W deitado",
        )
        .replace(
          "Levantamento terra romeno com halteres",
          "Ponte de glúteos",
        )
        .replace("Levantamento terra romeno", "Ponte de glúteos")
        .replace(
          "Desenvolvimento com halteres",
          "Flexão pike adaptada",
        )
        .replace("Rosca e extensão de tríceps", "Flexão fechada adaptada"),
    }));
  }
  if (/casa|condom[ií]nio|halter/i.test(equipment)) {
    return exercises.map((exercise) => ({
      ...exercise,
      name: exercise.name
        .replace(" ou livre", " com halter")
        .replace("Supino ou flexão", "Flexão ou supino com halteres")
        .replace("Puxada ou remada com elástico", "Remada com halter ou elástico")
        .replace("Tríceps na polia ou com halter", "Tríceps com halter"),
    }));
  }
  return exercises;
}

function trainingReply(
  answers: GrillingAnswers,
  request: string,
): AgentReply {
  const requestText = request.toLocaleLowerCase("pt-BR");
  const hasPlanIntent =
    /mont|plano|treino|divis|rotina|ajust|trocar|substitu|menos|mais|curto|longo|equip|dias|3x|4x|5x|em casa|halter/.test(
      requestText,
    );

  if (!hasPlanIntent) {
    return {
      reply:
        "Posso ajustar sua divisão educativa. Diga o que quer mudar, por exemplo: reduzir para 3 dias, adaptar para treino em casa ou trocar um exercício. Para avaliar técnica, dor ou cargas, procure um profissional.",
      mode: "structured",
    };
  }

  const objective =
    /força|performance/.test(requestText)
      ? "força/performance"
      : /emagrec|defini/.test(requestText)
        ? "emagrecimento/definição"
        : /hipertrof/.test(requestText)
          ? "hipertrofia"
          : answers.objective || "condicionamento";
  const level = answers.level || "iniciante";
  const equipment = /em casa|peso corporal/.test(requestText)
    ? "Em casa"
    : /condom[ií]nio|halter/.test(requestText)
      ? "Condomínio/Halteres"
      : answers.equipment || "academia completa";
  const daysCount = /3 dias|3x/.test(requestText)
    ? 3
    : /4 dias|4x/.test(requestText)
      ? 4
      : /5 dias|5x/.test(requestText)
        ? 5
        : /5|mais/i.test(answers.frequency ?? "")
          ? 5
          : /4/.test(answers.frequency ?? "")
            ? 4
            : 3;
  const reduceVolume = /menos|reduz|curto/.test(requestText);
  const increaseVolume = /mais volume|mais exerc[ií]cio/.test(requestText);

  const schedule: [string, typeof exerciseSets.complete][] =
    daysCount === 3
      ? [
          ["Segunda", exerciseSets.complete],
          ["Quarta", exerciseSets.lower],
          ["Sexta", exerciseSets.upper],
        ]
      : daysCount === 4
        ? [
            ["Segunda", exerciseSets.upper],
            ["Terça", exerciseSets.lower],
            ["Quinta", exerciseSets.upper],
            ["Sexta", exerciseSets.lower],
          ]
        : [
            ["Segunda", exerciseSets.push],
            ["Terça", exerciseSets.lower],
            ["Quarta", exerciseSets.pull],
            ["Sexta", exerciseSets.push],
            ["Sábado", exerciseSets.legs],
          ];

  const outline = schedule
    .map(([day, exercises]) => {
      const items = adaptExercises(
        exercises as typeof exerciseSets.complete,
        equipment,
      )
        .slice(0, reduceVolume ? 3 : undefined)
        .map(
          (exercise) => {
            const sets = Number.parseInt(exercise.sets, 10);
            const adjustedSets = reduceVolume
              ? Math.max(2, sets - 1)
              : increaseVolume
                ? Math.min(4, sets + 1)
                : sets;
            return `- ${exercise.name}: ${adjustedSets} séries × ${exercise.reps}; descanso ${exercise.rest}`;
          },
        )
        .join("\n");
      return `${day}\n${items}`;
    })
    .join("\n\n");

  const reply = [
    `Sugestão educativa de divisão para ${objective}, nível ${level}, com ${daysCount} dias por semana e equipamento: ${equipment}.${reduceVolume ? " Volume reduzido conforme solicitado." : ""}${increaseVolume ? " Volume aumentado de forma moderada conforme solicitado." : ""}`,
    outline,
    "Use esforço controlado, priorize técnica e faça aquecimento adequado. Ajuste exercícios, volume e progressão com um profissional; interrompa se houver dor ou mal-estar. Inclua dias de recuperação conforme sua rotina.",
  ].join("\n\n");

  return { reply, includesWorkoutPlan: true, mode: "structured" };
}

/**
 * Placeholders seguros para adaptadores de modelo futuros. A presença de uma
 * chave não dispara chamadas externas: o motor estruturado segue funcional
 * até que um provedor seja integrado e validado separadamente.
 */
export function configuredModelProvider(): "openai" | "gemini" | "structured" {
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.GEMINI_API_KEY) return "gemini";
  return "structured";
}

export async function generateAgentReply({
  agentId,
  messages,
  grillingAnswers = {},
}: {
  agentId: AgentId;
  messages: AgentMessage[];
  grillingAnswers?: GrillingAnswers;
}): Promise<AgentReply> {
  if (agentId === "nutrition") {
    return { reply: nutritionReply(lastUserMessage(messages)), mode: "structured" };
  }
  if (agentId === "offers") {
    return offersReply(lastUserMessage(messages));
  }
  return trainingReply(grillingAnswers, lastUserMessage(messages));
}
