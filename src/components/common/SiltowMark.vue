<script setup lang="ts">
/**
 * Siltow brand mark (otter head).
 * Colour is intentionally NOT set here so callers can pick it through `class`.
 */
withDefaults(defineProps<{ size?: number }>(), { size: 20 })
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class="shrink-0"
  >
    <path d="M6 5L8.5 7.5M18 5L15.5 7.5" />
    <path d="M7 9.5C7 7.5 9.2 6.5 12 6.5C14.8 6.5 17 7.5 17 9.5V14.5C17 17.5 14.8 19.5 12 19.5C9.2 19.5 7 17.5 7 14.5V9.5Z" />
    <circle cx="9.75" cy="10.5" r="1.25" />
    <circle cx="14.25" cy="10.5" r="1.25" />
    <path d="M12 11.75L11.25 13H12.75L12 11.75Z" />
    <path d="M9.5 19.2L8.5 21M14.5 19.2L15.5 21" />
  </svg>
</template>
