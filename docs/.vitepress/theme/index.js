import DefaultTheme from "vitepress/theme";
import "./style.css";
import Layout from "./Layout.vue";

import HomePage from "./components/HomePage.vue";
import OpenSourceCta from "./components/OpenSourceCta.vue";

/** @type {import('vitepress').Theme} */
export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component("HomePage", HomePage);
    app.component("OpenSourceCta", OpenSourceCta);
  },
};
