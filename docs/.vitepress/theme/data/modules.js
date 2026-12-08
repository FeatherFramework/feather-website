// Public resources in the FeatherFramework GitHub organisation.
// `featured` entries get a description card; the rest are listed by name.
export const featured = [
  { name: "feather-core", desc: "The required kernel: accounts, character sessions, migrations, RPC, events, providers and policy." },
  { name: "feather-menu-v2", desc: "Reactive NUI menus with pages, inputs, sliders and dropdowns, built from client Lua." },
  { name: "feather-character", desc: "Character creation, selection, appearance, first spawn, logout and deletion." },
  { name: "feather-inventory", desc: "Transactional inventory with item metadata, revisions, equipment and access control." },
  { name: "feather-admin", desc: "In-game admin menu with moderation, reports, cases and Authority-backed staff roles." },
  { name: "feather-recipe", desc: "txAdmin recipe that installs every resource in the right order and seeds the database." },
];

export const modules = [
  "access", "assets", "audit", "authority", "chat", "contracts", "doors", "economy",
  "hud", "jobs", "justice", "licenses", "loadscreen", "medical", "menu", "mysql",
  "notify", "organizations", "progressbar", "property", "pvp", "routing", "settings",
  "shops", "toolkit", "versioner", "weapons", "weather", "world",
].map((m) => `feather-${m}`);
