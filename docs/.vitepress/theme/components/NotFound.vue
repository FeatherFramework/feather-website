<script setup>
import { onMounted, ref } from "vue";
import { withBase } from "vitepress";
import FeatherMark from "./FeatherMark.vue";
import { redirects } from "../data/redirects.js";

const moving = ref(false);

onMounted(() => {
  const path = location.pathname.replace(/\.html$/, "").replace(/\/+$/, "").toLowerCase() || "/";
  const target = redirects[path];
  if (target) {
    moving.value = true;
    location.replace(withBase(target) + location.hash);
  }
});
</script>

<template>
  <section class="nf">
    <FeatherMark class="nf-feather" />
    <p class="nf-code">{{ moving ? "Moved" : "404" }}</p>
    <h1 class="nf-title">{{ moving ? "Taking you there" : "Page not found" }}</h1>
    <p class="nf-text">{{ moving ? "This page has a new address." : "This page has moved or never existed." }}</p>
    <div class="nf-actions">
      <a class="fx-btn fx-btn--primary" :href="withBase('/')">Back to home</a>
      <a class="fx-btn" :href="withBase('/api')">Browse the docs</a>
    </div>
  </section>
</template>

<style scoped>
.nf {
  min-height: calc(100vh - var(--vp-nav-height) - 40px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 64px 24px;
}
.nf-feather {
  height: 120px;
  width: auto;
  animation: nf-drift 6s ease-in-out infinite;
  transform-origin: 50% 90%;
}
.nf-code {
  margin-top: 28px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--fx-brass);
}
.nf-title {
  font-family: var(--fx-font-display);
  font-weight: 400;
  font-size: clamp(36px, 5.4vw, 58px);
  line-height: 1.05;
  margin-top: 10px;
}
.nf-text {
  max-width: 44ch;
  margin-top: 16px;
  font-size: 17px;
  color: var(--fx-text-2);
  line-height: 1.6;
}
.nf-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 30px;
}
@keyframes nf-drift {
  0%, 100% { transform: rotate(-6deg) translateY(0); }
  50% { transform: rotate(6deg) translateY(-8px); }
}
</style>
