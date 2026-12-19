import { homeMarkdown } from "../lib/markdown";
export const GET = () => new Response(homeMarkdown("en"), { headers: { "content-type": "text/markdown; charset=utf-8" } });
