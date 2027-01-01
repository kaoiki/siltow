<script setup lang="ts">
import { computed } from 'vue'
import { quickTags, type TagKey } from '../../data/rivulet'
import { fireBurst, originFromElement } from '../../utils/fireworks'

const props = defineProps<{
  reflection: string
  tags: TagKey[]
}>()

const emit = defineEmits<{
  'update:reflection': [value: string]
  'toggle-tag': [tag: TagKey]
}>()

function onTagClick(tag: TagKey, event: MouseEvent) {
  fireBurst(originFromElement(event.currentTarget as Element | null))
  emit('toggle-tag', tag)
}

const tagHint = computed(() =>
  props.tags.length > 0 ? `active: ${props.tags.join(', ')}` : 'click to toggle',
)
</script>

<template>
  <div class="px-lg py-lg border-t border-border bg-surface-elevated flex flex-col gap-md">
    <div class="flex flex-col gap-xs">
      <label for="reflection-input" class="font-label text-label-sm text-muted uppercase">
        One-Line Summary
      </label>
      <input
        id="reflection-input"
        type="text"
        :value="reflection"
        placeholder="Write a single-line summary in your own words..."
        class="w-full bg-ground border border-border rounded px-md py-sm font-body text-body-md text-on-surface placeholder:text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-state-change"
        @input="emit('update:reflection', ($event.target as HTMLInputElement).value)"
      >
    </div>

    <div class="flex flex-col gap-xs">
      <div class="flex items-center justify-between gap-sm">
        <span class="font-label text-label-sm text-muted uppercase">Quick Tags</span>
        <span class="font-mono text-mono-sm text-muted">{{ tagHint }}</span>
      </div>

      <div
        role="group"
        aria-label="Article quick actions"
        class="flex flex-wrap items-center gap-sm"
      >
        <button
          v-for="tag in quickTags"
          :key="tag.key"
          type="button"
          :aria-pressed="tags.includes(tag.key) ? 'true' : 'false'"
          class="px-sm py-xs rounded-sm border font-mono text-mono-sm transition-colors duration-state-change"
          :class="
            tags.includes(tag.key)
              ? 'bg-sage-tint text-on-sage-tint border-primary'
              : 'border-border bg-ground text-muted hover:text-on-surface hover:border-outline-subtle'
          "
          @click="onTagClick(tag.key, $event)"
        >
          {{ tag.label }}
        </button>
      </div>
    </div>
  </div>
</template>
