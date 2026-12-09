// /llms.txt: a plain markdown map of the site for AI tools (llmstxt.org).
// Built from the articles at build time, so new posts appear automatically.
export const dynamic = "force-static";

import { getArticles } from "@/lib/content";
import { sections, site, type SectionKey } from "@/lib/site";

export function GET() {
  const abs = (p: string) => `${site.url}${p}`;
  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.summary}`,
    "",
    "Educational content only, not personal financial advice. Worked examples are priced in US dollars; the author is UK-based and writes in UK English.",
    "",
    "## Calculators",
    `- [Covered call calculator](${abs("/tools/covered-call-calculator")}): income, maximum profit, breakeven and annualised return for a covered call, with a payoff chart`,
    `- [Cash-secured put calculator](${abs("/tools/cash-secured-put-calculator")}): income, maximum profit, breakeven and annualised return on the cash set aside for a cash-secured put, with a payoff chart`,
    "",
  ];
  for (const key of Object.keys(sections) as SectionKey[]) {
    const sec = sections[key];
    const articles = getArticles(key).filter((a) => !a.draft);
    if (!articles.length) continue;
    lines.push(`## ${sec.title}`, "", sec.intro, "");
    for (const a of articles) lines.push(`- [${a.title}](${abs(`${sec.path}/${a.slug}`)}): ${a.description}`);
    lines.push("");
  }
  lines.push(
    "## About",
    `- [About ${site.author.name}](${abs("/about")}): ${site.author.credential.replace(/^Written by /, "")}`,
    `- [Disclosures](${abs("/disclosures")})`,
    `- Contact: ${site.contact.email}`,
    "",
  );
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
