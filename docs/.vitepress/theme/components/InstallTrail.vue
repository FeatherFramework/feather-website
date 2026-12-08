<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import CopyField from "./CopyField.vue";

const RECIPE = "https://raw.githubusercontent.com/FeatherFramework/feather-recipe/main/recipe.yaml";
const KEY = "feather-install-steps";
const STEPS = 3;

// Server render: nothing ticked. Saved progress is restored after mount.
const done = ref(Array(STEPS).fill(false));
const count = computed(() => done.value.filter(Boolean).length);
const complete = computed(() => count.value === STEPS);
// Furthest ticked step: the red line fills the trail up to it.
const reach = computed(() => done.value.lastIndexOf(true));

const list = ref(null);
const dots = ref([]);
const trail = ref({ top: 0, height: 0, fill: 0 });

function measure() {
  const el = list.value;
  if (!el || !dots.value.length) return;
  const base = el.getBoundingClientRect().top;
  const centers = dots.value.map((d) => {
    const r = d.getBoundingClientRect();
    return r.top - base + r.height / 2;
  });
  const top = centers[0];
  const height = centers[centers.length - 1] - top;
  const fill = reach.value < 0 ? 0 : (centers[reach.value] - top) / (height || 1);
  trail.value = { top, height, fill };
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(done.value));
  } catch {}
}

function toggle(i) {
  done.value[i] = !done.value[i];
  save();
  nextTick(measure);
}

function markCopied() {
  if (done.value[1]) return;
  done.value[1] = true;
  save();
  nextTick(measure);
}

function reset() {
  done.value = Array(STEPS).fill(false);
  save();
  nextTick(measure);
}

let ro;
onMounted(() => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (Array.isArray(saved) && saved.length === STEPS) done.value = saved.map(Boolean);
  } catch {}
  measure();
  ro = new ResizeObserver(measure);
  ro.observe(list.value);
});
onBeforeUnmount(() => ro?.disconnect());
</script>

<template>
  <div class="trail-card" :class="{ complete }">
    <div class="trail-head">
      <p class="trail-label">Setup checklist</p>
      <p class="trail-count" aria-live="polite">
        <span class="visually-hidden">Steps done: </span>{{ count }} / {{ STEPS }}
      </p>
    </div>

    <div ref="list" class="steps-wrap">
    <span
      class="trail"
      aria-hidden="true"
      :style="{ top: `${trail.top}px`, height: `${trail.height}px`, '--fill': trail.fill }"
    />
    <ol class="steps">

      <li class="step" :class="{ done: done[0] }">
        <button
          :ref="(el) => (dots[0] = el)"
          type="button"
          class="dot"
          :aria-pressed="done[0]"
          aria-label="Step 1 done"
          @click="toggle(0)"
        >
          <span class="dot-n">1</span>
          <svg class="dot-check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
        </button>
        <div class="step-body">
          <h3>Get the server build</h3>
          <p>Download the latest recommended Cfx.re server artifact for Windows or Linux, then run FXServer to open txAdmin.</p>
        </div>
      </li>

      <li class="step" :class="{ done: done[1] }">
        <button
          :ref="(el) => (dots[1] = el)"
          type="button"
          class="dot"
          :aria-pressed="done[1]"
          aria-label="Step 2 done"
          @click="toggle(1)"
        >
          <span class="dot-n">2</span>
          <svg class="dot-check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
        </button>
        <div class="step-body">
          <h3>Point txAdmin at the recipe</h3>
          <p>Choose <strong>Remote URL Template</strong> and paste the Feather recipe.</p>
          <CopyField class="step-copy" label="Recipe" :value="RECIPE" @copied="markCopied" />
        </div>
      </li>

      <li class="step" :class="{ done: done[2] }">
        <button
          :ref="(el) => (dots[2] = el)"
          type="button"
          class="dot"
          :aria-pressed="done[2]"
          aria-label="Step 3 done"
          @click="toggle(2)"
        >
          <span class="dot-n">3</span>
          <svg class="dot-check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
        </button>
        <div class="step-body">
          <h3>Run the recipe</h3>
          <p>Add your Keymaster key, set the database name to <code>feather</code>, run the recipe and start the server.</p>
        </div>
      </li>
    </ol>
    </div>

    <div class="finish" :class="{ show: complete }" :aria-hidden="!complete">
      <div class="finish-inner">
        <div class="finish-row">
          <div class="finish-copy">
            <p class="finish-text">
              Your server is set up. Connect to it from RedM, then pick up the
              <a href="/api" :tabindex="complete ? 0 : -1">API docs</a>.
            </p>
            <button type="button" class="finish-reset" :tabindex="complete ? 0 : -1" @click="reset">Start over</button>
          </div>
          <div class="stamp" aria-hidden="true">
            <span>Ready to ride</span>
            <i v-for="n in 8" :key="n" class="puff" :style="{ '--a': `${n * 45 + 10}deg` }" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.trail-card {
  position: relative;
  min-width: 0;
  border-radius: 12px;
  border: 1px solid var(--fx-line);
  background: var(--fx-surface);
  transition: border-color 0.4s;
}
.trail-card.complete {
  border-color: color-mix(in srgb, var(--fx-accent) 45%, transparent);
}

.trail-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 18px 28px 0;
}
.trail-label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--fx-brass);
}
.trail-count {
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--fx-text-3);
}
.complete .trail-count {
  color: var(--fx-accent);
}

.steps-wrap {
  position: relative;
}
.steps {
  list-style: none;
  margin: 0;
  padding: 0;
}

/* The trail: dashed brass, with a red line that rides along it as steps get ticked. */
.trail {
  --x: 44px;
  position: absolute;
  left: calc(var(--x) - 1px);
  width: 2px;
  background: repeating-linear-gradient(
    to bottom,
    color-mix(in srgb, var(--fx-brass) 55%, transparent) 0 5px,
    transparent 5px 10px
  );
  pointer-events: none;
}
.trail::after {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--fx-accent);
  transform-origin: top;
  transform: scaleY(var(--fill, 0));
  transition: transform 0.7s var(--fx-ease);
}

.step {
  position: relative;
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr);
  gap: 18px;
  padding: 22px 28px;
}

.dot {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1.5px solid color-mix(in srgb, var(--fx-brass) 70%, transparent);
  background: var(--fx-surface);
  color: var(--fx-brass);
  cursor: pointer;
  transition: background-color 0.25s, border-color 0.25s, transform 0.15s;
}
.dot:hover {
  border-color: var(--fx-accent);
  color: var(--fx-accent);
}
.dot:active {
  transform: scale(0.92);
}
.dot:focus-visible {
  outline: 2px solid var(--fx-accent);
  outline-offset: 3px;
}
.dot-n,
.dot-check {
  grid-area: 1 / 1;
  transition: opacity 0.2s, transform 0.35s var(--fx-ease-spring);
}
.dot-n {
  font-size: 13px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.dot-check {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: var(--fx-on-accent);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 16;
  stroke-dashoffset: 16;
  opacity: 0;
}
.done .dot {
  border-color: var(--fx-btn-bg);
  background: var(--fx-btn-bg);
  animation: pop 0.4s var(--fx-ease-spring);
}
.done .dot-n {
  opacity: 0;
  transform: scale(0.5);
}
.done .dot-check {
  opacity: 1;
  stroke-dashoffset: 0;
  transition: opacity 0.1s, stroke-dashoffset 0.35s 0.08s var(--fx-ease);
}

.step h3 {
  font-size: 17px;
  font-weight: 600;
  line-height: 32px;
  letter-spacing: -0.015em;
  color: var(--fx-text);
  transition: color 0.3s;
}
.step p {
  margin-top: 2px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--fx-text-2);
  transition: color 0.3s;
}
.done h3,
.done p {
  color: var(--fx-text-3);
}
.step code {
  font-size: 0.875em;
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--vp-c-default-soft);
  color: var(--fx-text);
}
.step strong {
  font-weight: 600;
  color: inherit;
}
.step-copy {
  margin-top: 14px;
}

/* ---------- the finish: a rubber stamp and a puff of dust ---------- */
.finish {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  visibility: hidden;
  transition: grid-template-rows 0.5s var(--fx-ease), opacity 0.3s, visibility 0s 0.5s;
}
.finish.show {
  grid-template-rows: 1fr;
  opacity: 1;
  visibility: visible;
  transition: grid-template-rows 0.5s var(--fx-ease), opacity 0.3s;
}
.finish-inner {
  min-height: 0;
  overflow: hidden;
}
/* once the row has opened, let the dust puffs spill past it */
.finish.show .finish-inner {
  animation: unclip 0s 0.5s forwards;
}
.finish-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin: 0 28px;
  padding: 18px 0 22px 50px;
  border-top: 1px solid var(--fx-line);
}
.finish-copy {
  flex: 1;
  min-width: 0;
}
.finish-text {
  font-size: 15px;
  line-height: 1.6;
  color: var(--fx-text);
}
.finish-text a {
  color: var(--fx-accent);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.finish-reset {
  margin-top: 6px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--fx-text-3);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.finish-reset:hover {
  color: var(--fx-text);
}

.stamp {
  position: relative;
  flex: none;
  margin: 6px 4px;
  pointer-events: none;
}
.stamp span {
  display: block;
  padding: 6px 12px 4px;
  border: 3px double var(--fx-red);
  border-radius: 4px;
  font-family: var(--fx-font-display);
  font-size: 19px;
  line-height: 1.1;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--fx-red);
  transform: rotate(-8deg);
}
.finish.show .stamp span {
  animation: stamp 0.5s 0.25s cubic-bezier(0.2, 1.5, 0.4, 1) both;
}
.puff {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 10px;
  height: 10px;
  margin: -5px 0 0 -5px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--fx-brass) 55%, transparent);
  opacity: 0;
}
.finish.show .puff {
  animation: puff 0.8s 0.4s ease-out both;
}

@keyframes unclip {
  to { overflow: visible; }
}
@keyframes pop {
  50% { transform: scale(1.18); }
}
@keyframes stamp {
  from { opacity: 0; transform: scale(1.8); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes puff {
  0% { opacity: 0.9; transform: rotate(var(--a)) translateX(30px) scale(0.6); }
  100% { opacity: 0; transform: rotate(var(--a)) translateX(92px) scale(1.6); }
}

@media (max-width: 639px) {
  .trail-head {
    padding: 16px 18px 0;
  }
  .trail {
    --x: 34px;
  }
  .step {
    gap: 14px;
    padding: 20px 18px;
  }
  .finish-row {
    flex-direction: column-reverse;
    align-items: flex-start;
    margin: 0 18px;
    padding-left: 0;
  }
  .stamp span {
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .trail::after,
  .finish {
    transition: none;
  }
  .finish.show .puff {
    animation: none;
  }
}
</style>
