<script setup>
import { ref } from "vue";

const props = defineProps({
  label: { type: String, required: true },
  value: { type: String, required: true },
});
const emit = defineEmits(["copied"]);

const copied = ref(false);
let timer;

async function copy() {
  try {
    await navigator.clipboard.writeText(props.value);
  } catch {
    const ta = Object.assign(document.createElement("textarea"), { value: props.value });
    document.body.append(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  copied.value = true;
  emit("copied");
  clearTimeout(timer);
  timer = setTimeout(() => (copied.value = false), 1800);
}
</script>

<template>
  <div class="copy" :class="{ copied }">
    <span class="copy-label">{{ label }}</span>
    <code class="copy-value" :title="value"><bdi>{{ value }}</bdi></code>
    <button type="button" class="copy-btn" :aria-label="copied ? 'Copied' : `Copy ${label}`" @click="copy">
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <g class="i-copy" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">
          <rect x="6.5" y="6.5" width="10" height="10" rx="2.2" />
          <path d="M13.5 6.5V5.2A1.7 1.7 0 0 0 11.8 3.5H5.2A1.7 1.7 0 0 0 3.5 5.2v6.6a1.7 1.7 0 0 0 1.7 1.7h1.3" />
        </g>
        <path class="i-check" d="M4.5 10.5l3.6 3.5 7.4-8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
    <span class="sr-only" aria-live="polite">{{ copied ? "Copied to clipboard" : "" }}</span>
  </div>
</template>

<style scoped>
.copy {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 46px;
  padding: 0 6px 0 14px;
  border-radius: 8px;
  border: 1px solid var(--fx-line-strong);
  background: color-mix(in srgb, var(--fx-surface) 75%, transparent);
  transition: border-color 0.3s;
}
.copy:hover,
.copy.copied {
  border-color: var(--fx-text-3);
}
.copy-label {
  flex: none;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--fx-text-3);
}
.copy-value {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  color: var(--fx-text-2);
  background: none !important;
  padding: 0 !important;
  direction: rtl;
  text-align: left;
}
.copy-btn {
  flex: none;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  color: var(--fx-text-2);
  transition: background-color 0.2s, color 0.2s, transform 0.15s;
}
.copy-btn:hover {
  background: var(--vp-c-default-soft);
  color: var(--fx-text);
}
.copy-btn:active {
  transform: scale(0.9);
}
.copy-btn:focus-visible {
  outline: 2px solid var(--fx-accent);
  outline-offset: 1px;
}
.copy-btn svg {
  width: 18px;
  height: 18px;
}
.i-copy,
.i-check {
  transition: opacity 0.25s, transform 0.4s var(--fx-ease-spring);
  transform-origin: center;
  transform-box: fill-box;
}
.i-check {
  opacity: 0;
  transform: scale(0.4);
  stroke-dasharray: 20;
  stroke-dashoffset: 20;
}
.copied .i-copy {
  opacity: 0;
  transform: scale(0.6);
}
.copied .i-check {
  opacity: 1;
  transform: none;
  stroke-dashoffset: 0;
  color: var(--fx-accent);
  transition: opacity 0.2s, transform 0.4s var(--fx-ease-spring), stroke-dashoffset 0.45s 0.05s var(--fx-ease);
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
