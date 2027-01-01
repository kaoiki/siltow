<script setup lang="ts">
/**
 * Frameless shell — no top bar, no footer.
 * For pages that shouldn't carry the site chrome: privacy policy, terms,
 * log in / log out. Keeps only the page background + text colours.
 *
 * `centered` vertically centers the content, handy for a login card.
 */
withDefaults(defineProps<{ centered?: boolean }>(), { centered: false })
</script>

<template>
  <div
    class="min-h-screen flex flex-col bg-ground text-on-ground font-body antialiased selection:bg-sage-tint selection:text-on-sage-tint"
  >
    <main
      class="flex-1 flex flex-col"
      :class="centered ? 'items-center justify-center' : ''"
    >
      <slot />
    </main>
  </div>
</template>
