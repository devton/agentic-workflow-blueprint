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
| `src/i18n/copy.ts` | Every word of the home, in English (`/`) and Portuguese (`/pt/`). Change text here. |
| `src/i18n/docs.ts` | Text of `/docs/` and `/radioactive/` in both languages. |
| `src/data/workflows.ts` | The workflow catalog: categories and one-line blurbs. The build fails if it doesn't match `../workflows/`. |
| `src/layouts/Page.astro` | Head tags, top bar, theme toggle, EN/PT switch and footer of every page. |
| `src/components/Home.astro` | The home: learning-loop diagram and the run 1 to run 10 example. |
| `src/components/Docs.astro`, `Radioactive.astro` | `/docs/` and `/radioactive/`. |
| `src/pages/workflows/[...id]/` | One page per workflow, rendered from the real `workflows/<id>/SKILL.md`, plus the raw file at `/workflows/<id>/SKILL.md`. English only, like the contracts. |
| `src/styles/site.css` | Palette and type (same tokens as tonlandia's `base.css`). |
| `src/lib/markdown.ts` | The page as Markdown for agents: `/index.md`, `/pt/index.md` and `/llms.txt`. |
| `public/illustrations/` | The hero illustration (same file as `docs/img/` and tonlandia). `public/og.jpg` is its 1200×630 crop. |

When `SKILL.md` or a workflow changes something the site states (the contract sections, the install command, the
radioactive phases), update `src/i18n/copy.ts` or `src/i18n/docs.ts` in the same pull request. Adding or removing a
workflow folder means adding or removing its entry in `src/data/workflows.ts`; the build tells you.

`public/_redirects` keeps old URLs working (the removed `html-manual` workflow goes to the docs).

## Deploy

`wrangler.jsonc` deploys the Worker `workflow-blueprint`, reachable at its workers.dev URL. The live domain
workflow-blueprint.com is still served by the older Cloudflare Pages project; moving the domain to this Worker is a
separate, explicit step.
