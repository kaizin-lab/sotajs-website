/**
 * Prefix absolute internal Markdown links with Astro's base path.
 *
 * Starlight prefixes generated navigation links automatically, but hardcoded
 * links like `/docs/quick-start/` do not get the base. This keeps docs working
 * both at a custom domain (base "/") and at a project GitHub Pages URL
 * (base "/sotajs-website").
 */
export default function prefixBaseLinks(options = {}) {
  const base = (options.base ?? "/").replace(/\/$/, "");

  return (tree) => {
    if (!base) return;

    const walk = (node) => {
      if (!node || typeof node !== "object") return;

      if (
        (node.type === "link" || node.type === "image") &&
        typeof node.url === "string" &&
        node.url.startsWith("/") &&
        !node.url.startsWith("//") &&
        !node.url.startsWith(`${base}/`)
      ) {
        node.url = `${base}${node.url}`;
      }

      for (const child of node.children ?? []) {
        walk(child);
      }
    };

    walk(tree);
  };
}
