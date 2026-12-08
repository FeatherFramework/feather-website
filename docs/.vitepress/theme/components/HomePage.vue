<script setup>
import HomeHero from "./HomeHero.vue";
import FeatureRow from "./FeatureRow.vue";
import SpotlightCard from "./SpotlightCard.vue";
import InstallTrail from "./InstallTrail.vue";
import OpenSourceCta from "./OpenSourceCta.vue";
import { featured, modules } from "../data/modules.js";

const ORG = "https://github.com/FeatherFramework";
</script>

<template>
  <div class="home">
    <HomeHero />

    <section class="section" aria-labelledby="why-title">
      <div class="fx-container">
        <header class="section-head">
          <h2 id="why-title" class="fx-h2">How you build on it</h2>
          <p class="fx-lede">Every resource exposes named exports that return a result you check. Here are three of them.</p>
        </header>
        <div class="features">
          <FeatureRow link="/api/RPC" link-text="RPC docs">
            <template #title>RPC between client and server</template>
            <template #text>
              Register a versioned route on the server and call it from the client. Core attaches the account and character
              to every request, enforces payload and rate limits, and hands back an <code>ok</code> or error result.
            </template>
            <template #code><slot name="feature-rpc" /></template>
          </FeatureRow>
          <FeatureRow link="/api/Menu" link-text="Menu docs">
            <template #title>In-game menus</template>
            <template #text>
              Feather Menu v2 draws pages of buttons, sliders, inputs, dropdowns and color pickers from client Lua, handles
              focus and controller input, and calls you back when the player changes something.
            </template>
            <template #code><slot name="feature-menu" /></template>
          </FeatureRow>
          <FeatureRow link="/api/Prompts" link-text="Prompts docs">
            <template #title>Prompts, blips and peds</template>
            <template #text>
              Feather Toolkit wraps the natives you would otherwise call by hash. Every prompt, blip, ped and object belongs to
              the resource that made it and is cleaned up when that resource stops.
            </template>
            <template #code><slot name="feature-world" /></template>
          </FeatureRow>
        </div>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="eco-title">
      <div class="fx-container">
        <header class="section-head">
          <h2 id="eco-title" class="fx-h2">Resources</h2>
          <p class="fx-lede">
            Feather is split into separate resources that each own their data and talk through Core. The recipe installs the
            full set in the right order, or you can pick the ones your server needs.
          </p>
        </header>
        <ul class="eco-grid">
          <li v-for="m in featured" :key="m.name">
            <SpotlightCard :href="`${ORG}/${m.name}`" external>
              <div class="eco-card">
                <p class="eco-name">{{ m.name }}</p>
                <p class="eco-desc">{{ m.desc }}</p>
                <span class="eco-go" aria-hidden="true">
                  <svg viewBox="0 0 16 16"><path d="M5 11L11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
                </span>
              </div>
            </SpotlightCard>
          </li>
        </ul>
        <div class="eco-more">
          <h3 class="eco-more-title">More resources</h3>
          <p class="eco-more-note">Each is a <code>feather-</code> repository on GitHub.</p>
          <ul>
            <li v-for="m in modules" :key="m">
              <a :href="`${ORG}/${m}`" target="_blank" rel="noopener" :aria-label="m">{{ m.replace("feather-", "") }}</a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="install-title">
      <div class="fx-container install">
        <header class="section-head install-head">
          <h2 id="install-title" class="fx-h2">Install</h2>
          <p class="fx-lede">
            The Feather recipe sets up the resources and the database. Tick off each step as you go, or follow the setup guide
            for screenshots.
          </p>
          <a class="fx-btn install-cta" href="/guide">
            Setup guide
            <svg class="fx-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </a>
        </header>
        <InstallTrail />
      </div>
    </section>

    <OpenSourceCta />
  </div>
</template>

<style scoped>
.home {
  overflow-x: clip;
}

/* One rhythm for every section: 96px on phones, 128px on desktop. */
.section {
  position: relative;
  padding: 96px 0;
}
@media (min-width: 960px) {
  .section {
    padding: 128px 0;
  }
}
.section--alt {
  background: var(--vp-c-bg-alt);
  border-block: 1px solid var(--fx-line);
}
.section-head {
  max-width: 1040px;
}

.features {
  display: grid;
  gap: 56px;
  margin-top: 64px;
}

/* ---------- resources ---------- */
.eco-grid {
  list-style: none;
  padding: 0;
  margin: 56px 0 0;
  display: grid;
  gap: 16px;
}
@media (min-width: 640px) {
  .eco-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (min-width: 1024px) {
  .eco-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.eco-card {
  position: relative;
  padding-right: 24px;
}
.eco-name {
  font-family: var(--vp-font-family-mono);
  font-size: 14.5px;
  font-weight: 600;
  color: var(--fx-text);
}
.eco-desc {
  margin-top: 10px;
  font-size: 15px;
  line-height: 1.55;
  color: var(--fx-text-2);
}
.eco-go {
  position: absolute;
  top: 0;
  right: -4px;
  color: var(--fx-text-3);
  transition: color 0.2s;
}
.eco-go svg {
  display: block;
  width: 16px;
  height: 16px;
}
.spot:hover .eco-go {
  color: var(--fx-accent);
}

.eco-more {
  margin-top: 56px;
  padding-top: 32px;
  border-top: 1px solid var(--fx-line);
}
.eco-more-title {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--fx-brass);
}
.eco-more-note {
  margin-top: 6px;
  font-size: 14px;
  color: var(--fx-text-3);
}
.eco-more-note code {
  font-size: 0.92em;
  color: var(--fx-text-2);
}
.eco-more ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 2px 24px;
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
}
.eco-more a {
  display: block;
  padding: 6px 0;
  font-family: var(--vp-font-family-mono);
  font-size: 14px;
  color: var(--fx-text-2);
  text-decoration: none;
  transition: color 0.15s;
}
.eco-more a:hover {
  color: var(--fx-accent);
}

/* ---------- install ---------- */
.install {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 48px;
}
@media (min-width: 1024px) {
  .install {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: 64px;
    align-items: start;
  }
  .install-head {
    position: sticky;
    top: calc(var(--vp-nav-height) + 48px);
  }
}
.install-cta {
  margin-top: 28px;
}
</style>
