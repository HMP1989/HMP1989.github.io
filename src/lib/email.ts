import "server-only";
import type { ObfuscatedEmail } from "@/data/resume.types";

/**
 * Encodes the address for the client: reversed, then base64. Only this
 * opaque string reaches the HTML / RSC payload; EmailButton decodes it on
 * click. It keeps the address away from simple scrapers, not determined ones.
 */
export function encodeEmail({ user, domain, tld }: ObfuscatedEmail): string {
  const address = `${user}@${domain}.${tld}`;
  return Buffer.from([...address].reverse().join(""), "utf8").toString("base64");
}
