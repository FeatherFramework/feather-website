<script setup>
defineProps({
  eyebrow: { type: String, default: "" },
  link: { type: String, default: "" },
  linkText: { type: String, default: "Read the docs" },
});
</script>

<template>
  <article class="row">
    <div class="row-copy">
      <p v-if="eyebrow" class="fx-eyebrow">{{ eyebrow }}</p>
      <h3 class="row-title"><slot name="title" /></h3>
      <div class="row-text"><slot name="text" /></div>
      <a v-if="link" class="row-link" :href="link">
        {{ linkText }}
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </a>
    </div>
    <div class="row-code vp-doc">
      <slot name="code" />
    </div>
  </article>
</template>

<style scoped>
/* Text on the left, code on the right, the same way every time. */
.row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 28px;
  padding-top: 40px;
  border-top: 1px solid var(--fx-line);
}
@media (min-width: 960px) {
  .row {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: 64px;
  }
}
.row-copy {
  min-width: 0;
}
.row-title {
  margin: 0;
  font-size: 24px;
  font-weight: 650;
  line-height: 1.25;
  letter-spacing: -0.022em;
  color: var(--fx-text);
  text-wrap: balance;
}
.row-text {
  margin-top: 12px;
  color: var(--fx-text-2);
  font-size: 16px;
  line-height: 1.65;
  max-width: 44ch;
}
.row-text :deep(code) {
  font-size: 0.875em;
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--vp-c-default-soft);
  color: var(--fx-text);
}
.row-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 18px;
  font-size: 15px;
  font-weight: 600;
  color: var(--fx-accent);
  text-decoration: none;
}
.row-link svg {
  width: 15px;
  height: 15px;
  transition: transform 0.25s var(--fx-ease);
}
.row-link:hover svg {
  transform: translateX(2px);
}

.row-code {
  position: relative;
  min-width: 0;
  overflow: hidden;
  border-radius: 10px;
  border: 1px solid var(--fx-line);
  background: var(--fx-code-bg);
}
.row-code :deep(div[class*="language-"]) {
  margin: 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
}
.row-code :deep(pre) {
  margin: 0 !important;
  padding: 20px 0 !important;
}
.row-code :deep(code) {
  font-size: 13.5px;
  line-height: 1.7;
}
@media (max-width: 639px) {
  .row-code :deep(code) {
    font-size: 12.5px;
  }
}
.row-code :deep(span.lang) {
  font-family: var(--vp-font-family-mono);
  top: 10px;
  right: 16px;
}
</style>
