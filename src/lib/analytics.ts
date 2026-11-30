/**
 * Utilitários de analytics anonimizado (LGPD).
 *
 * Regra do projeto: nenhum IP é gravado em texto puro. Guardamos apenas o
 * hash SHA-256 do IP combinado com um salt secreto (`IP_HASH_SALT`), o que
 * permite agregação por visitante sem reter dado pessoal direto.
 */

import { createHash } from "node:crypto";

const BOT_USER_AGENT_PATTERN =
  /(bot|crawler|spider|crawl|slurp|bingpreview|facebookexternalhit|whatsapp|telegram|monitoring|pingdom|uptime|headlesschrome|phantomjs|lighthouse|preview)/i;

/** Indica se o user-agent parece de bot/robô e não deve contar como clique real. */
export function isLikelyBot(userAgent: string | null): boolean {
  if (!userAgent) {
    return true;
  }
  return BOT_USER_AGENT_PATTERN.test(userAgent);
}

/**
 * Extrai o IP do cliente a partir dos headers do proxy (a Vercel envia
 * `x-forwarded-for`). Retorna o primeiro IP da cadeia.
 */
export function getClientIp(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const [first] = forwardedFor.split(",");
    return first?.trim() || "unknown";
  }
  return headers.get("x-real-ip") ?? "unknown";
}

/** Gera o hash SHA-256(salt + IP). Nunca retorna o IP em texto puro. */
export function hashIp(ip: string): string {
  const salt = process.env.IP_HASH_SALT ?? "";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}
