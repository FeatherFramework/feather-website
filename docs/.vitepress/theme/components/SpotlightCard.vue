<script setup>
// A card, optionally a link.
defineProps({
  href: { type: String, default: "" },
  external: { type: Boolean, default: false },
});
</script>

<template>
  <component
    :is="href ? 'a' : 'div'"
    class="spot"
    :href="href || undefined"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener' : undefined"
  >
    <slot />
  </component>
</template>

<style scoped>
.spot {
  position: relative;
  display: block;
  height: 100%;
  padding: 26px;
  border-radius: var(--fx-radius);
  background: var(--fx-surface);
  border: 1px solid var(--fx-line);
  color: inherit;
  text-decoration: none;
  transition: border-color 0.2s;
}
a.spot:hover {
  border-color: var(--fx-brass);
}
a.spot:focus-visible {
  outline: 2px solid var(--fx-accent);
  outline-offset: 3px;
}
</style>
