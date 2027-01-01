<script setup lang="ts">
/**
 * Material Symbols glyph wrapper.
 * Size follows the `text-*` utility passed via `class`, e.g.
 *   <AppIcon name="person" class="text-body-md" />
 */
defineProps<{ name: string }>()
</script>

<template>
  <span class="material-symbols-outlined" aria-hidden="true">{{ name }}</span>
</template>
