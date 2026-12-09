import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitepress";

const SITE_URL = "https://featherframework.net";
const SITE_NAME = "Feather Framework";
const SITE_DESCRIPTION =
  "Feather is a free, open-source RedM framework in Lua. A contract-based core with characters, inventory, economy, menus and admin, set up by one txAdmin recipe.";
const OG_IMAGE = `${SITE_URL}/og-image.png`;
const GITHUB = "https://github.com/FeatherFramework";
const DISCORD = "https://discord.gg/zBCPbPJGZw";
// Google Analytics 4 measurement ID for the featherframework.net web stream.
const GA_ID = "G-Z5YERBJ3TJ";

/**
 * API sidebar. Pages are grouped by hand so the docs read in a sensible order;
 * any new file dropped into docs/api that is not listed here still shows up
 * under "More" so nothing silently disappears.
 */
const API_GROUPS = [
  ["Getting Started", { Initialize: "Getting Started", "Error-Codes": "Error Codes", "Useful-Links": "Useful Links" }],
  [
    "Core",
    {
      User: "Accounts",
      Character: "Character Sessions",
      RPC: "RPC",
      Events: "Events",
      Providers: "Providers & Policy",
      Notifications: "Notifications",
      Locale: "Locale",
    },
  ],
  [
    "Toolkit",
    {
      Toolkit: "Overview",
      Blips: "Blips",
      Objects: "Objects",
      Pedestrians: "Peds",
      Prompts: "Prompts",
      Keys: "Keys & Controls",
      "Render-Text": "Render Text",
      Progressbar: "Progress Bar",
    },
  ],
  [
    "Resources",
    {
      Menu: "Menu v2",
      "Menu-v1": "Menu v1 (legacy)",
      Inventory: "Inventory",
      Economy: "Economy",
      Instances: "Routing Buckets",
      Database: "Database",
      Admin: "Admin",
      HUD: "HUD",
      PVP: "PVP",
      Settings: "Settings",
      World: "World",
      Versioner: "Versioner",
    },
  ],
];

function apiSidebar() {
  const dir = fileURLToPath(new URL("../api", import.meta.url));
  const files = readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.slice(0, -3));
  const known = new Set();
  const groups = API_GROUPS.map(([text, pages]) => ({
    text,
    collapsed: false,
    items: Object.entries(pages)
      .filter(([file]) => files.includes(file))
      .map(([file, label]) => {
        known.add(file);
        return { text: label, link: `/api/${file}` };
      }),
  }));
  const extra = files.filter((f) => !known.has(f)).sort();
  if (extra.length) {
    groups.push({
      text: "More",
      collapsed: false,
      items: extra.map((f) => ({ text: f.replace(/-/g, " "), link: `/api/${f}` })),
    });
  }
  return [{ text: "Overview", link: "/api" }, ...groups];
}

function pageUrl(relativePath) {
  const path = relativePath.replace(/(^|\/)index\.md$/, "$1").replace(/\.md$/, "");
  return `${SITE_URL}/${path}`;
}

export default defineConfig({
  lang: "en-US",
  title: SITE_NAME,
  titleTemplate: ":title | Feather Framework",
  description: SITE_DESCRIPTION,
  cleanUrls: true,
  lastUpdated: true,
  appearance: "dark",

  sitemap: { hostname: SITE_URL },

  markdown: {
    theme: { light: "github-light", dark: "github-dark-dimmed" },
    image: { lazyLoading: true },
    languageAlias: { cfg: "ini" },
  },

  head: [
    // Lets CSS hide below-the-fold reveal targets only when JS will reveal them.
    ["link", { rel: "preload", href: "/fonts/holtwood-one-sc.woff2", as: "font", type: "font/woff2", crossorigin: "" }],
    ["link", { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
    ["link", { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" }],
    ["link", { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" }],
    ["link", { rel: "manifest", href: "/site.webmanifest" }],
    ["meta", { name: "theme-color", content: "#120e0b" }],
    ["meta", { name: "color-scheme", content: "dark light" }],
    ["meta", { property: "og:site_name", content: SITE_NAME }],
    ["meta", { property: "og:locale", content: "en_US" }],
    ["meta", { property: "og:image", content: OG_IMAGE }],
    ["meta", { property: "og:image:width", content: "1200" }],
    ["meta", { property: "og:image:height", content: "630" }],
    ["meta", { property: "og:image:alt", content: "Feather Framework, the open-source RedM framework" }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:image", content: OG_IMAGE }],
    // Google Analytics. Client-side route changes are picked up by GA4's
    // enhanced measurement (history events), so no router hook is needed.
    ["script", { async: "", src: `https://www.googletagmanager.com/gtag/js?id=${GA_ID}` }],
    [
      "script",
      {},
      `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${GA_ID}");`,
    ],
  ],

  transformHead({ pageData, siteData }) {
    if (pageData.isNotFound) return [["meta", { name: "robots", content: "noindex" }]];

    const url = pageUrl(pageData.relativePath);
    const fm = pageData.frontmatter;
    const isHome = fm.layout === "home";
    const title = isHome ? `${SITE_NAME}: the open-source RedM framework` : `${pageData.title} | ${SITE_NAME}`;
    const description = pageData.description || fm.description || siteData.description;

    const head = [
      ["link", { rel: "canonical", href: url }],
      ["meta", { property: "og:type", content: isHome ? "website" : "article" }],
      ["meta", { property: "og:url", content: url }],
      ["meta", { property: "og:title", content: title }],
      ["meta", { property: "og:description", content: description }],
      ["meta", { name: "twitter:title", content: title }],
      ["meta", { name: "twitter:description", content: description }],
    ];

    const graph = [];
    if (isHome) {
      graph.push(
        {
          "@type": "Organization",
          "@id": `${SITE_URL}/#org`,
          name: SITE_NAME,
          url: SITE_URL,
          logo: `${SITE_URL}/apple-touch-icon.png`,
          sameAs: [GITHUB, DISCORD],
        },
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: SITE_NAME,
          url: SITE_URL,
          publisher: { "@id": `${SITE_URL}/#org` },
        },
        {
          "@type": "SoftwareSourceCode",
          name: "Feather Core",
          description: SITE_DESCRIPTION,
          codeRepository: `${GITHUB}/feather-core`,
          programmingLanguage: "Lua",
          runtimePlatform: "RedM",
          license: "https://www.gnu.org/licenses/gpl-3.0.html",
          author: { "@id": `${SITE_URL}/#org` },
        }
      );
    } else {
      const crumbs = [{ name: "Home", item: SITE_URL }];
      if (pageData.relativePath.startsWith("api/")) crumbs.push({ name: "Docs", item: `${SITE_URL}/api` });
      crumbs.push({ name: pageData.title, item: url });
      graph.push({
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
      });
    }
    head.push([
      "script",
      { type: "application/ld+json" },
      JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
    ]);
    return head;
  },

  themeConfig: {
    logo: { src: "/logo.svg", width: 18, height: 36, alt: "" },
    siteTitle: "Feather",
    outline: { level: [2, 3], label: "On this page" },
    search: { provider: "local" },

    nav: [
      { text: "Guide", link: "/guide", activeMatch: "^/guide" },
      { text: "Docs", link: "/api", activeMatch: "^/api" },
      { text: "Team", link: "/team" },
    ],

    socialLinks: [
      { icon: "github", link: GITHUB, ariaLabel: "Feather Framework on GitHub" },
      { icon: "discord", link: DISCORD, ariaLabel: "Join the Feather Discord" },
    ],

    sidebar: { "/api": apiSidebar() },

    editLink: {
      pattern: "https://github.com/FeatherFramework/feather-website/edit/main/docs/:path",
      text: "Edit this page on GitHub",
    },

    lastUpdated: { text: "Updated" },

    footer: {
      message:
        "Released under the GNU General Public License v3.0. Not affiliated with Rockstar Games, Take-Two Interactive or Cfx.re.",
      copyright:
        'Copyright © 2023-present <a href="https://github.com/FeatherFramework">Feather Framework contributors</a>',
    },
  },
});
