<script setup>
import CopyField from "./CopyField.vue";
import FrontierScene from "./FrontierScene.vue";

const RECIPE = "https://raw.githubusercontent.com/FeatherFramework/feather-recipe/main/recipe.yaml";
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-bg" aria-hidden="true">
      <FrontierScene class="hero-scene" />
      <div class="hero-shade" />
    </div>

    <div class="fx-container hero-grid">
      <div class="hero-copy">
        <h1 id="hero-title" class="hero-title" aria-label="The open-source framework for RedM servers.">
          <span class="hero-line hero-pre"><span>The open-source framework for</span></span>
          <span class="hero-line hero-big"><span><em>RedM</em></span></span>
          <span class="hero-line"><span>servers.</span></span>
        </h1>

        <p class="hero-lede">
          Feather is a modular Lua framework for RedM. It covers characters, inventory, economy, menus, admin and more,
          and installs from a single txAdmin recipe.
        </p>

        <div class="hero-actions">
          <a class="fx-btn fx-btn--primary" href="/guide">
            Get started
            <svg class="fx-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </a>
          <a class="fx-btn hero-btn-ghost" href="/api">Read the docs</a>
        </div>

        <CopyField class="hero-recipe" label="txAdmin recipe" :value="RECIPE" />
      </div>

    </div>

    <svg class="hero-edge" viewBox="0 14 1600 34" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="fx-edge-paper" x1="0" y1="0" x2="0" y2="1">
          <stop class="ep-top" offset="0" />
          <stop class="ep-bot" offset=".7" />
        </linearGradient>
      </defs>
      <path class="rim" d="M0 48L0.0 23.6L4.7 23.3L8.9 22.0L13.0 22.1L21.5 21.6L29.0 23.2L30.2 19.0L31.4 23.5L37.8 24.0L41.9 23.2L49.1 23.9L55.5 23.8L63.2 23.4L64.4 21.2L65.6 23.6L68.8 23.1L77.8 24.1L82.2 22.4L88.9 22.8L96.6 21.3L105.1 20.3L112.8 21.0L120.3 20.5L128.2 22.3L136.8 21.6L142.6 21.7L150.0 21.6L158.5 21.0L166.9 20.5L172.9 20.6L180.9 22.0L189.2 22.0L196.1 22.7L197.3 19.3L198.5 22.4L203.2 20.7L209.1 21.1L216.0 23.0L223.1 20.6L224.3 19.2L225.5 21.1L227.5 20.0L228.7 17.5L229.9 21.3L234.7 20.6L243.6 21.8L252.0 21.9L259.7 22.5L265.6 24.4L273.3 25.0L280.2 25.1L286.4 24.5L294.6 24.1L299.0 23.3L306.8 22.8L310.9 22.7L317.9 24.0L324.3 24.0L329.5 25.3L337.0 25.6L343.5 23.8L350.5 25.0L359.1 23.8L364.4 22.3L365.6 20.7L366.8 23.7L368.5 22.6L374.0 22.1L375.2 18.7L376.4 21.7L381.4 20.3L382.6 19.0L383.8 21.5L386.4 22.1L391.2 20.3L399.8 21.4L407.1 21.0L413.3 21.5L421.7 24.0L427.4 24.3L434.7 24.0L439.7 25.0L445.8 25.9L453.9 28.2L455.1 23.6L456.3 27.6L462.4 27.1L470.8 27.1L476.8 26.3L483.7 27.5L484.9 24.2L486.1 27.4L489.3 27.0L493.9 27.7L495.1 25.8L496.3 28.3L500.4 28.4L508.6 26.6L516.8 27.5L524.4 28.7L525.6 25.2L526.8 29.5L533.2 27.1L538.5 26.9L539.7 25.1L540.9 27.4L543.4 28.0L549.6 27.3L555.0 27.2L560.1 27.3L566.2 27.4L573.3 27.8L579.7 27.1L585.3 27.6L586.5 23.9L587.7 28.0L593.5 29.0L594.7 26.2L595.9 28.9L602.4 28.3L608.7 28.2L609.9 25.9L611.1 28.8L613.1 27.2L617.2 27.9L618.4 25.6L619.6 28.2L625.6 28.0L629.8 27.7L631.0 23.4L632.2 27.5L637.3 29.0L644.2 28.3L649.7 26.4L657.7 26.2L661.8 24.8L666.5 25.8L672.7 25.5L676.9 24.8L685.0 25.8L690.2 26.3L691.4 23.7L692.6 25.6L694.9 24.9L699.1 24.8L706.3 24.4L707.5 22.3L708.7 25.1L712.5 24.2L719.7 24.6L726.9 25.1L735.0 23.5L743.8 22.1L751.2 22.9L756.2 24.4L762.6 23.4L767.5 24.0L771.5 24.8L772.7 22.5L773.9 25.3L777.9 24.8L779.1 22.5L780.3 25.3L785.4 23.2L790.3 24.3L791.5 20.9L792.7 24.3L795.7 24.6L801.4 24.0L802.6 20.5L803.8 23.7L808.9 23.5L815.5 21.9L822.6 21.4L830.4 22.3L831.6 19.5L832.8 21.9L836.3 21.1L844.3 20.9L852.8 21.5L854.0 17.3L855.2 22.0L857.3 20.0L865.9 20.8L873.5 22.2L878.2 20.3L884.5 21.2L885.7 17.6L886.9 21.8L891.6 20.3L900.1 21.2L906.0 21.2L912.9 22.7L914.1 19.8L915.3 21.7L921.3 21.2L929.2 20.7L938.0 21.1L944.3 20.5L951.5 22.2L956.6 21.3L957.8 18.6L959.0 21.4L964.2 22.1L972.3 21.0L979.5 20.0L987.1 21.4L992.1 20.7L1000.6 21.0L1009.5 21.3L1018.4 20.2L1025.1 19.4L1033.1 18.8L1038.7 19.0L1047.2 19.7L1055.5 20.6L1061.2 21.6L1065.6 20.9L1071.9 23.3L1078.6 21.8L1086.4 21.4L1092.9 22.4L1097.0 22.9L1098.2 19.3L1099.4 22.4L1105.1 24.0L1106.3 20.3L1107.5 24.0L1109.4 24.0L1117.4 22.8L1122.3 24.5L1127.9 22.5L1135.9 21.3L1140.6 22.3L1145.3 21.7L1151.9 21.5L1153.1 18.5L1154.3 22.8L1159.5 22.5L1167.7 22.9L1175.2 23.0L1183.9 25.1L1190.4 24.9L1199.1 25.1L1203.5 25.6L1204.7 20.8L1205.9 25.1L1208.6 24.2L1215.3 23.5L1220.7 24.5L1228.4 23.1L1235.6 23.4L1242.2 23.0L1250.4 23.7L1257.2 22.5L1262.8 22.5L1268.7 22.3L1269.9 21.0L1271.1 23.0L1276.9 23.2L1285.4 21.9L1290.4 23.0L1298.7 22.2L1307.5 24.6L1314.1 24.3L1321.0 23.3L1326.0 23.6L1332.7 22.7L1339.2 22.7L1346.2 22.5L1350.4 23.1L1359.2 23.6L1365.8 23.8L1367.0 19.9L1368.2 24.3L1371.8 23.7L1379.8 23.9L1386.6 23.3L1393.1 22.6L1394.3 20.7L1395.5 23.1L1400.5 23.8L1404.9 24.0L1411.6 24.1L1417.6 25.2L1426.4 22.5L1435.0 21.9L1440.4 24.0L1446.7 23.2L1451.4 23.3L1457.5 22.5L1465.6 22.0L1474.1 22.5L1480.5 22.8L1486.1 22.9L1491.1 22.3L1498.1 21.9L1506.8 21.4L1511.4 22.0L1519.3 22.6L1523.4 23.5L1528.4 22.4L1533.5 21.3L1541.0 22.2L1542.2 18.6L1543.4 21.8L1546.6 21.5L1552.4 21.5L1553.6 18.1L1554.8 22.2L1559.5 23.2L1564.0 24.7L1565.2 21.8L1566.4 24.9L1571.6 25.0L1576.2 25.2L1582.8 26.6L1584.0 23.0L1585.2 27.3L1588.1 27.3L1589.3 23.5L1590.5 26.8L1593.0 26.5L1594.2 24.3L1595.4 27.3L1599.7 26.7L1600.0 27.2L1600 48Z" />
      <path class="paper" d="M0 48L0.0 25.5L4.7 25.4L8.9 25.2L13.0 24.5L21.5 24.6L29.0 25.2L37.8 25.5L41.9 25.5L49.1 25.9L55.5 25.4L63.2 25.9L68.8 25.8L77.8 25.8L82.2 25.1L88.9 24.4L96.6 23.7L105.1 23.3L112.8 23.1L120.3 22.4L128.2 24.4L136.8 24.6L142.6 23.7L150.0 23.7L158.5 23.1L166.9 22.9L172.9 23.0L180.9 24.4L189.2 24.7L196.1 24.6L203.2 23.1L209.1 23.6L216.0 24.6L223.1 23.4L227.5 23.0L234.7 23.4L243.6 23.6L252.0 24.6L259.7 25.2L265.6 26.4L273.3 27.6L280.2 27.5L286.4 27.1L294.6 26.2L299.0 25.9L306.8 25.6L310.9 25.7L317.9 26.5L324.3 26.7L329.5 27.4L337.0 27.2L343.5 27.0L350.5 26.7L359.1 26.0L364.4 25.5L368.5 25.1L374.0 23.9L381.4 23.3L386.4 23.9L391.2 23.0L399.8 23.2L407.1 22.9L413.3 24.2L421.7 26.3L427.4 26.6L434.7 27.0L439.7 27.0L445.8 29.0L453.9 30.0L462.4 29.2L470.8 29.4L476.8 29.5L483.7 29.3L489.3 29.8L493.9 30.2L500.4 30.2L508.6 28.9L516.8 30.7L524.4 31.1L533.2 30.0L538.5 29.8L543.4 29.5L549.6 29.5L555.0 29.6L560.1 29.2L566.2 29.5L573.3 29.4L579.7 28.9L585.3 29.9L593.5 30.9L602.4 31.0L608.7 30.9L613.1 30.3L617.2 30.5L625.6 29.8L629.8 29.9L637.3 30.7L644.2 30.3L649.7 28.7L657.7 28.3L661.8 27.4L666.5 27.5L672.7 27.5L676.9 27.2L685.0 27.8L690.2 27.9L694.9 27.6L699.1 26.9L706.3 26.9L712.5 25.8L719.7 26.1L726.9 27.3L735.0 26.0L743.8 25.0L751.2 24.9L756.2 25.8L762.6 26.0L767.5 26.9L771.5 27.3L777.9 27.4L785.4 26.0L790.3 26.8L795.7 27.0L801.4 26.3L808.9 25.9L815.5 24.8L822.6 24.5L830.4 24.1L836.3 23.8L844.3 23.9L852.8 23.8L857.3 23.0L865.9 23.2L873.5 24.1L878.2 23.5L884.5 23.7L891.6 23.3L900.1 23.6L906.0 23.0L912.9 24.3L921.3 24.3L929.2 22.7L938.0 23.8L944.3 23.0L951.5 23.6L956.6 23.6L964.2 23.8L972.3 22.9L979.5 22.0L987.1 22.9L992.1 22.3L1000.6 23.5L1009.5 23.5L1018.4 22.9L1025.1 22.1L1033.1 21.9L1038.7 21.9L1047.2 21.9L1055.5 23.6L1061.2 24.0L1065.6 24.0L1071.9 24.8L1078.6 24.8L1086.4 23.9L1092.9 24.3L1097.0 24.5L1105.1 26.1L1109.4 25.9L1117.4 24.9L1122.3 26.0L1127.9 25.6L1135.9 24.3L1140.6 25.2L1145.3 24.4L1151.9 24.5L1159.5 24.9L1167.7 24.3L1175.2 24.9L1183.9 26.6L1190.4 27.8L1199.1 27.1L1203.5 27.0L1208.6 26.5L1215.3 26.7L1220.7 26.3L1228.4 26.2L1235.6 25.1L1242.2 25.0L1250.4 25.4L1257.2 25.7L1262.8 25.0L1268.7 25.3L1276.9 25.2L1285.4 24.9L1290.4 24.6L1298.7 25.3L1307.5 26.1L1314.1 26.3L1321.0 25.0L1326.0 25.4L1332.7 25.5L1339.2 25.3L1346.2 25.0L1350.4 25.0L1359.2 26.2L1365.8 26.3L1371.8 26.0L1379.8 25.4L1386.6 25.2L1393.1 25.4L1400.5 25.6L1404.9 26.4L1411.6 27.1L1417.6 26.7L1426.4 25.2L1435.0 25.0L1440.4 25.7L1446.7 25.8L1451.4 25.9L1457.5 24.8L1465.6 24.9L1474.1 24.9L1480.5 24.5L1486.1 24.6L1491.1 24.1L1498.1 24.7L1506.8 24.2L1511.4 24.3L1519.3 25.1L1523.4 25.0L1528.4 25.1L1533.5 24.3L1541.0 23.8L1546.6 23.7L1552.4 24.4L1559.5 25.6L1564.0 26.6L1571.6 26.9L1576.2 27.5L1582.8 29.1L1588.1 29.2L1593.0 29.3L1599.7 28.5L1600.0 28.7L1600 48Z" />
    </svg>
  </section>
</template>

<style scoped>
.hero {
  /* The hero follows the theme: a clear afternoon in light, moonlit night in dark. */
  --fx-text: #1b140d;
  --fx-text-2: #2f251a;
  --fx-text-3: #4a3c2a;
  --fx-line: rgba(27, 20, 13, 0.14);
  --fx-line-strong: rgba(27, 20, 13, 0.26);
  --fx-surface: #f6efde;
  --fx-accent: #1d6178;
  --fx-red: #9c1c12;
  --fx-brass: #6d4f1f;
  --fx-btn-bg: #1d6178;
  --fx-btn-bg-hover: #174f63;
  --fx-on-accent: #f6ecd8;
  --fx-code-bg: #f7f0df;
  --fx-accent-soft: rgba(29, 97, 120, 0.1);
  --hero-wash: 238, 244, 247;
  --hero-glass: rgba(255, 251, 242, 0.72);

  position: relative;
  overflow: hidden;
  isolation: isolate;
  color: var(--fx-text);
  background: #9cc6df;
  padding: calc(var(--vp-nav-height) + 44px) 0 300px;
  margin-top: calc(var(--vp-nav-height) * -1);
}
.dark .hero {
  --fx-text: #efe4cc;
  --fx-text-2: #d6c7a6;
  --fx-text-3: #a8977a;
  --fx-line: rgba(239, 228, 204, 0.1);
  --fx-line-strong: rgba(239, 228, 204, 0.2);
  --fx-surface: #121a28;
  --fx-accent: #6cc1e3;
  --fx-red: #ef6a52;
  --fx-brass: #d4af72;
  --fx-btn-bg: #1f6680;
  --fx-btn-bg-hover: #22708a;
  --fx-code-bg: #0b111c;
  --fx-accent-soft: rgba(108, 193, 227, 0.14);
  --hero-wash: 4, 7, 13;
  --hero-glass: rgba(8, 13, 24, 0.6);
  background: #0a1322;
}
@media (min-width: 1024px) {
  .hero {
    min-height: min(920px, 100vh);
    padding: calc(var(--vp-nav-height) + 96px) 0 240px;
  }
}

/* ---------- background ---------- */
.hero-bg {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}
.hero-scene {
  position: absolute;
  inset: auto 0 0 0;
  height: 100%;
}
.hero-shade {
  position: absolute;
  inset: 0;
  -webkit-mask-image: linear-gradient(180deg, #000 55%, transparent 85%);
  mask-image: linear-gradient(180deg, #000 55%, transparent 85%);
  background:
    linear-gradient(90deg, rgba(var(--hero-wash), 0.72) 0%, rgba(var(--hero-wash), 0.36) 45%, rgba(var(--hero-wash), 0) 70%),
    linear-gradient(180deg, rgba(var(--hero-wash), 0.45) 0%, rgba(var(--hero-wash), 0) 30%);
}
@media (max-width: 1023px) {
  .hero-shade {
    background: linear-gradient(180deg, rgba(var(--hero-wash), 0.78) 0%, rgba(var(--hero-wash), 0.5) 55%, rgba(var(--hero-wash), 0) 80%);
  }
}

/* torn paper edge: the page below is torn and laid over the scene, with a
   pale fibre rim and a soft shadow. Both themes get one. */
.hero-edge {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  display: block;
  width: 100%;
  height: 26px;
  filter: drop-shadow(0 -2px 3px rgba(0, 0, 0, 0.45));
}
.hero-edge .paper {
  fill: url(#fx-edge-paper);
}
.hero-edge .ep-top,
.hero-edge .ep-bot {
  stop-color: var(--vp-c-bg);
}
.hero-edge .rim {
  fill: #fbf6ea;
}
/* on dark the torn sheet is a shade lighter at the tear, fading into the page */
.dark .hero-edge .ep-top {
  stop-color: #2a2119;
}
.dark .hero-edge .rim {
  fill: #6b5844;
}

/* ---------- layout ---------- */
.hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 56px;
  align-items: start;
}
.hero-copy {
  min-width: 0;
  max-width: 640px;
}

/* ---------- copy ---------- */
.hero-title {
  margin: 0;
  font-family: var(--fx-font-display);
  font-weight: 400;
  font-size: clamp(40px, 5.4vw, 76px);
  line-height: 1.02;
  letter-spacing: 0.005em;
  color: var(--fx-text);
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.45), 0 14px 40px rgba(255, 255, 255, 0.35);
}
.dark .hero-title {
  text-shadow: 0 2px 0 rgba(0, 0, 0, 0.35), 0 18px 40px rgba(0, 0, 0, 0.45);
}
.hero-line {
  display: block;
  overflow: hidden;
  padding: 0.04em 0 0.08em;
  margin: -0.04em 0 -0.08em;
}
.hero-line > span {
  display: inline-block;
  animation: line-rise 1.1s var(--fx-ease) both;
}
.hero-line:nth-child(2) > span { animation-delay: 0.08s; }
.hero-line:nth-child(3) > span { animation-delay: 0.16s; }
.hero-title em {
  font-style: normal;
  color: var(--fx-red);
}
/* poster-style mixed sizes: small print, then the big word */
.hero-pre {
  font-family: var(--fx-font-sc);
  font-size: clamp(19px, 0.36em, 27px);
  letter-spacing: 0.06em;
  line-height: 1.2;
  margin-bottom: 0.1em;
}
.hero-big {
  font-size: 1.75em;
  line-height: 0.92;
}

.hero-lede {
  margin-top: 28px;
  max-width: 50ch;
  font-family: var(--fx-font-print);
  font-style: italic;
  font-size: 21px;
  line-height: 1.55;
  color: var(--fx-text-2);
  text-wrap: pretty;
  animation: fade-up 0.9s 0.3s var(--fx-ease) both;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
  animation: fade-up 0.9s 0.4s var(--fx-ease) both;
}
.hero-btn-ghost {
  background: var(--hero-glass);
  backdrop-filter: blur(6px);
}
.hero-recipe {
  margin-top: 24px;
  max-width: 480px;
  animation: fade-up 0.9s 0.5s var(--fx-ease) both;
}
.hero-recipe:deep(.copy),
.hero-recipe.copy {
  background: var(--hero-glass);
}

@keyframes line-rise {
  from { transform: translateY(110%); }
  to { transform: none; }
}
@keyframes fade-up {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: none; }
}
</style>
