<template>
  <section class="oss" aria-labelledby="oss-title">
    <div class="fx-container oss-inner">
      <div class="bill-wrap">
        <span class="nail" aria-hidden="true" />
        <article class="bill">
          <div class="bill-frame">
            <h2 id="oss-title" class="bill-title ignore-header">Help<br />Wanted</h2>
            <p class="bill-roles">Scripters &middot; Testers &middot; Writers</p>
            <div class="bill-rule" aria-hidden="true">
              <svg viewBox="0 0 120 12"><path d="M0 6h48M72 6h48" stroke="currentColor" stroke-width="1" /><path d="M60 1l5 5-5 5-5-5z" fill="currentColor" /></svg>
            </div>
            <p class="bill-text">
              Feather is free, GPL-3.0 licensed and maintained by volunteers. Bug reports, pull requests and testing all
              help. Questions go in the Discord.
            </p>
            <div class="bill-actions">
              <a class="fx-btn fx-btn--primary" href="https://github.com/FeatherFramework" target="_blank" rel="noopener">
                <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" /></svg>
                Contribute on GitHub
              </a>
              <a class="fx-btn" href="https://discord.gg/zBCPbPJGZw" target="_blank" rel="noopener">
                <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M13.55 3.01A13.2 13.2 0 0 0 10.3 2l-.42.83a12.3 12.3 0 0 0-3.76 0L5.7 2a13.2 13.2 0 0 0-3.26 1.01C.38 6.1-.18 9.12.1 12.1a13.3 13.3 0 0 0 4 2.02l.85-1.38a8.6 8.6 0 0 1-1.35-.65l.33-.26a9.5 9.5 0 0 0 8.14 0l.33.26c-.43.26-.88.47-1.35.65l.85 1.38a13.3 13.3 0 0 0 4-2.02c.33-3.46-.56-6.45-2.35-9.09M5.35 10.27c-.79 0-1.44-.73-1.44-1.62s.63-1.62 1.44-1.62 1.45.73 1.44 1.62c0 .89-.64 1.62-1.44 1.62m5.3 0c-.79 0-1.44-.73-1.44-1.62s.63-1.62 1.44-1.62 1.45.73 1.44 1.62c0 .89-.63 1.62-1.44 1.62" /></svg>
                Join the Discord
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.oss {
  position: relative;
  padding: 112px 0 128px;
}
.oss-inner {
  display: flex;
  justify-content: center;
}
.bill-wrap {
  position: relative;
  width: min(100%, 620px);
}
/* the handbill is printed paper in both themes */
.bill {
  --fx-text: #20170f;
  --fx-text-2: #4a3c2b;
  --fx-text-3: #6b5b45;
  --fx-line-strong: rgba(32, 23, 15, 0.42);
  --fx-accent: #9c1c12;
  --fx-btn-bg: #9c1c12;
  --fx-btn-bg-hover: #7e140c;
  --fx-brass: #7a5a26;
  position: relative;
  padding: 14px;
  color: var(--fx-text);
  background:
    radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(110, 70, 30, 0.22)),
    radial-gradient(40% 30% at 82% 88%, rgba(120, 76, 30, 0.14), transparent 70%),
    radial-gradient(30% 25% at 12% 16%, rgba(120, 76, 30, 0.12), transparent 70%),
    #eadcbc;
  border-radius: 2px;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.4) inset,
    0 2px 4px rgba(0, 0, 0, 0.25),
    0 30px 60px -30px rgba(0, 0, 0, 0.6);
  transform: rotate(-1.4deg);
  transform-origin: 50% 0;
  transition: transform 0.7s var(--fx-ease-spring);
}
.bill-wrap:hover .bill {
  transform: rotate(0deg);
}
.bill::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.35;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .12 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
.bill-frame {
  position: relative;
  padding: 44px 36px 40px;
  text-align: center;
  container-type: inline-size;
  border: 3px double rgba(32, 23, 15, 0.7);
  outline: 1px solid rgba(32, 23, 15, 0.3);
  outline-offset: -10px;
}
.nail {
  position: absolute;
  z-index: 2;
  top: -6px;
  left: 50%;
  width: 14px;
  height: 14px;
  translate: -50% 0;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #d9c7a2, #6b5636 55%, #2a2016);
  box-shadow: 0 3px 4px rgba(0, 0, 0, 0.45);
}
.bill-title {
  margin: 0;
  padding: 0;
  border: 0;
  font-family: var(--fx-font-display);
  font-weight: 400;
  font-size: clamp(44px, 9vw, 84px);
  font-size: min(84px, 16cqi);
  line-height: 0.95;
  white-space: nowrap;
  letter-spacing: 0.01em;
  text-transform: uppercase;
  color: var(--fx-text);
}
.bill-roles {
  margin-top: 18px;
  font-family: var(--fx-font-sc);
  font-size: clamp(17px, 2.4vw, 21px);
  letter-spacing: 0.08em;
  color: var(--fx-accent);
}
.bill-rule {
  margin: 18px auto 0;
  width: 120px;
  color: var(--fx-brass);
}
.bill-rule svg {
  display: block;
  width: 100%;
  height: auto;
}
.bill-text {
  margin: 18px auto 0;
  max-width: 46ch;
  font-family: var(--fx-font-print);
  font-style: italic;
  font-size: 19px;
  line-height: 1.5;
  color: var(--fx-text-2);
  text-wrap: pretty;
}
.bill-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 30px;
}
.bill .fx-btn:not(.fx-btn--primary):hover {
  background: rgba(32, 23, 15, 0.06);
}
@media (max-width: 520px) {
  .bill-frame {
    padding: 36px 18px 32px;
  }
  .bill-actions .fx-btn {
    width: 100%;
    justify-content: center;
  }
}
@media (prefers-reduced-motion: reduce) {
  .bill {
    transition: none;
  }
}
</style>
