// Build-time numbers for the home page. Counted from the repo, never hand-typed.
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const apiDir = fileURLToPath(new URL("../../../api", import.meta.url));

export default {
  watch: ["../../../api/*.md"],
  load() {
    return {
      apiPages: readdirSync(apiDir).filter((f) => f.endsWith(".md")).length,
    };
  },
};
