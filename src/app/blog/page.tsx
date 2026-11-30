import type { Metadata } from "next";

import { AgentHub } from "@/components/agent-hub";

export const metadata: Metadata = {
  title: "Agentes Especialistas",
  description:
    "Converse com especialistas estruturados em suplementação, comparação de custo por dose e planejamento educativo de treino.",
};

export default function BlogPage() {
  return <AgentHub />;
}
