// The parts of the shared template used by Bushu's TypeScript scripts.
export const FAMILY: readonly { id: string; name: string; kana: string }[];
export const FAMILY_SCRIPT: string;
export const FAMILY_EMBED_BUILDER_WORDS: Record<"en" | "ja", Record<string, string>>;
export function familyRepo(id: string): string;
export function familyHead(options: {
  id: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
}): string;
export function familyHeader(options: { id: string; links?: { href: string; say: string }[] }): string;
export function familyFooter(options: { id: string }): string;
export function familyUnreviewed(options: { id: string }): string;
export const familyEmbedBuilder: { toString(): string };
