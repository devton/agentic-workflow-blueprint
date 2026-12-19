// The home page as Markdown, for agents: /index.md, /pt/index.md and /llms.txt.
// Built from the same copy as the HTML page, so the two never drift.
import { copy, install, repo, post, type Lang } from "../i18n/copy";

export function homeMarkdown(lang: Lang): string {
  const c = copy[lang];
  const out: string[] = [];
  out.push(`# workflow-blueprint`, "", `> ${c.description}`, "");
  out.push(`${c.hero.h1a} ${c.hero.strike}. ${c.hero.h1b}`, "", c.hero.lede, "", "```sh", install, "```", "");
  out.push(`## ${c.problem.h2}`, "", c.problem.p, "");
  for (const l of c.problem.levels) out.push(`${l.n}. **${l.name}**${l.tag ? ` (${l.tag})` : ""}: ${l.text} ${l.who} ${l.cost}`);
  out.push("", `## ${c.loop.h2}`, "");
  c.loop.steps.forEach((s, i) => out.push(`${i + 1}. **${s.name}**: ${s.text}`));
  out.push("", `## ${c.runs.h2}`, "", c.runs.p, "");
  for (const r of c.runs.list) out.push(`- **${r.label}** "${r.said}": ${r.wf} ${c.runs.metrics.wf}, ${r.rules} ${c.runs.metrics.rules}, ${r.q} ${c.runs.metrics.q}. ${r.learned}`);
  out.push("", `_${c.runs.note}_`, "", `## ${c.contract.h2}`, "", c.contract.p, "");
  out.push(`| Section | | |`, `|---|---|---|`);
  for (const [n, q, a] of c.contract.sections) out.push(`| ${n} | ${q} | ${a} |`);
  out.push("", `## ${c.why.h2}`, "", `**${c.why.model.name}**`, ...c.why.model.items.map((i) => `- ${i}`), "", `**${c.why.repo.name}**`, ...c.why.repo.items.map((i) => `- ${i}`));
  out.push("", `## ${c.start.h2}`, "");
  c.start.steps.forEach((s, i) => out.push(`${i + 1}. **${s.name}**: \`${s.code}\`. ${s.text}`));
  out.push("", `${c.start.more} ${post[lang]}`, "", `Source: ${repo}`, "");
  return out.join("\n");
}
