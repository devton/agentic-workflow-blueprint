import { defineConfig } from "astro/config";

// workflow-blueprint.com: the landing page of this skill.
// English is the default language, at the root; Portuguese lives under /pt/.
export default defineConfig({
  site: "https://workflow-blueprint.com",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "pt"],
    routing: { prefixDefaultLocale: false },
  },
});
