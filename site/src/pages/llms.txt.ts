// llms.txt (https://llmstxt.org): what this site is and where the Markdown lives.
import { copy, install, repo, post } from "../i18n/copy";
import { homeMarkdown } from "../lib/markdown";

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
