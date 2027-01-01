<script setup lang="ts">
/**
 * Floating "Highlight" button shown above a text selection.
 * `mousedown.prevent.stop` keeps the browser selection alive and keeps the
 * document-level mousedown listener from dismissing the popover.
 */
defineProps<{ x: number; y: number }>()

const emit = defineEmits<{ highlight: [] }>()
</script>

<template>
  <button
    type="button"
    class="fixed z-30 bg-primary text-on-primary font-mono text-mono-sm px-sm py-xs rounded-sm border border-primary shadow-sm hover:opacity-90"
    :style="{ top: `${y}px`, left: `${x}px` }"
    @mousedown.prevent.stop
    @click="emit('highlight')"
  >
    Highlight
  </button>
</template>
