import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import prefixBaseLinks from "./src/plugins/prefix-base-links.mjs";

const site = process.env.SITE_URL ?? "https://kaizin-lab.github.io";
const base = process.env.SITE_BASE ?? "/sotajs-website";

export default defineConfig({
  site,
  base,
  markdown: {
    remarkPlugins: [[prefixBaseLinks, { base }]],
  },
  integrations: [
    starlight({
      title: "SotaJS",
      description:
        "Domain-first TypeScript framework for business logic, explicit ports and composition.",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/kaizin-lab/sotajs",
        },
      ],
      editLink: {
        baseUrl: "https://github.com/kaizin-lab/sotajs-website/edit/main/",
      },
      customCss: ["./src/styles/starlight.css"],
      sidebar: [
        {
          label: "Start",
          items: [
            { label: "Introduction", link: "/docs/" },
            { label: "Quick start", link: "/docs/quick-start/" },
            { label: "Examples", link: "/docs/examples/" },
          ],
        },
        {
          label: "Framework",
          autogenerate: { directory: "docs/framework" },
        },
        {
          label: "Domain",
          items: [
            { label: "Core concepts", link: "/docs/core-concepts/" },
            { label: "Full cycle", link: "/docs/getting-started/" },
            {
              label: "Domain guides",
              autogenerate: { directory: "docs/guides" },
            },
          ],
        },
        {
          label: "Transport",
          autogenerate: { directory: "docs/transport" },
        },
        {
          label: "Presentation",
          autogenerate: { directory: "docs/presentation" },
        },
        {
          label: "API",
          autogenerate: { directory: "docs/api" },
        },
        {
          label: "FAQ",
          autogenerate: { directory: "docs/faq" },
        },
        {
          label: "Internals",
          autogenerate: { directory: "docs/how-it-works" },
        },
        {
          label: "Migration",
          autogenerate: { directory: "docs/migration" },
        },
        {
          label: "Reference",
          items: [
            { label: "Style guide", link: "/docs/style-guide/" },
            { label: "What we don't cover", link: "/docs/what-we-dont-cover/" },
            { label: "NestJS", link: "/docs/nestjs/" },
            { label: "ORM integration", link: "/docs/orm-integration/" },
          ],
        },
      ],
    }),
    mdx({ remarkPlugins: [[prefixBaseLinks, { base }]] }),
    sitemap(),
  ],
  vite: { plugins: [tailwindcss()] },
});
