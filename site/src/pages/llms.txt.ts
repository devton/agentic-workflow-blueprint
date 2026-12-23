// llms.txt (https://llmstxt.org): what this site is and where the Markdown lives.
import { copy, install, repo, post } from "../i18n/copy";
import { homeMarkdown } from "../lib/markdown";
import { contracts } from "../data/workflows";

export const GET = ({ site }: { site: URL }) => {
  const c = copy.en;
  const body = [
    "# workflow-blueprint",
    "",
    `> ${c.description}`,
    "",
    `Install: \`${install}\``,
    "",
    "## Pages",
    "",
    `- [Home (English, Markdown)](${new URL("/index.md", site)})`,
    `- [Home (Português, Markdown)](${new URL("/pt/index.md", site)})`,
    `- [Docs](${new URL("/docs/", site)}): first blueprint, orchestrator, template.json, routing matrix, contract sections, glossary`,
    `- [radioactive](${new URL("/radioactive/", site)}): the full-lifecycle workflow, explained`,
    "",
    "## Workflow contracts (raw SKILL.md)",
    "",
    ...contracts().map((w) => `- [${w.id}](${new URL(`/workflows/${w.id}/SKILL.md`, site)}): ${w.summary}`),
    "",
    "## Source",
    "",
    `- [Repository: SKILL.md, workflows/, runbooks/](${repo})`,
    `- [Long read on tonlandia](${post.en})`,
    "",
    "---",
    "",
    homeMarkdown("en"),
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
};
