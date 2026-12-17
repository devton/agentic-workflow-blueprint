# workflow-blueprint.com

The landing page of this skill, rebuilt in the visual style of [tonlandia.com](https://www.tonlandia.com):
warm paper, Newsreader serif, green accent, light and dark themes, and the riso blueprint illustration.

Built with [Astro](https://astro.build), served as static assets by Cloudflare Workers (no Worker code).

```sh
npm install
npm run dev              # http://localhost:4321/
npm run build            # static site in dist/
npm run deploy:preview   # build + wrangler deploy (needs CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID)
```

## Where things are

| Path | What it is |
|---|---|
| `src/i18n/copy.ts` | Every word of the page, in English (`/`) and Portuguese (`/pt/`). Change text here. |
| `src/components/Home.astro` | Layout, the learning-loop diagram and the run 1 to run 10 example. |
| `src/styles/site.css` | Palette and type (same tokens as tonlandia's `base.css`). |
| `src/lib/markdown.ts` | The page as Markdown for agents: `/index.md`, `/pt/index.md` and `/llms.txt`. |
| `public/illustrations/` | The hero illustration (same file as `docs/img/` and tonlandia). `public/og.jpg` is its 1200×630 crop. |

When `SKILL.md` changes something the page states (the contract sections, the install command, the phases), update
`src/i18n/copy.ts` in the same pull request.

## Deploy

`wrangler.jsonc` deploys the Worker `workflow-blueprint`, reachable at its workers.dev URL. The live domain
workflow-blueprint.com is still served by the older Cloudflare Pages project; moving the domain to this Worker is a
separate, explicit step.
