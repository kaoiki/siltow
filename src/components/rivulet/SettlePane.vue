<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '../common/AppIcon.vue'
import { quickTags, type TagKey } from '../../data/rivulet'
import { fireBurst, originFromElement } from '../../utils/fireworks'

const props = defineProps<{
  reflection: string
  tags: TagKey[]
}>()

const emit = defineEmits<{
  'update:reflection': [value: string]
  'toggle-tag': [tag: TagKey]
  settle: []
}>()

function onTagClick(tag: TagKey, event: MouseEvent) {
  fireBurst(originFromElement(event.currentTarget as Element | null))
  emit('toggle-tag', tag)
}

const isSettled = computed(() => props.tags.includes('settle'))
const hasSummary = computed(() => props.reflection.trim().length > 0)

const inputEl = ref<HTMLInputElement | null>(null)

const summaryHint = computed(() => {
  if (isSettled.value) return 'settled'
  return hasSummary.value ? 'enter to settle' : 'write a line to settle'
})

function onSubmitSummary(event: Event) {
  if (isSettled.value) return

  // Empty submit: nudge focus back to the field instead of failing silently.
  if (!hasSummary.value) {
    inputEl.value?.focus()
    return
  }

  fireBurst(originFromElement(event.currentTarget as Element | null))
  emit('settle')
}

function clearSummary() {
  emit('update:reflection', '')
  inputEl.value?.focus()
}

const tagHint = computed(() =>
  props.tags.length > 0 ? `active: ${props.tags.join(', ')}` : 'click to toggle',
)
</script>

<template>
  <div class="px-lg py-lg border-t border-border bg-surface-elevated flex flex-col gap-md">
    <div class="flex flex-col gap-xs">
      <div class="flex items-center justify-between gap-sm">
        <label for="reflection-input" class="font-label text-label-sm text-muted uppercase">
          One-Line Summary
        </label>
        <span
          class="font-mono text-mono-sm"
          :class="isSettled ? 'text-primary' : 'text-muted'"
        >
          {{ summaryHint }}
        </span>
      </div>

      <form class="relative" @submit.prevent="onSubmitSummary">
        <input
          id="reflection-input"
          ref="inputEl"
          type="text"
          :value="reflection"
          placeholder="e.g. Plain text outlives the applications that wrote it."
          class="w-full bg-ground border border-border rounded pr-[68px] pl-md py-sm font-body text-body-md text-on-surface placeholder:text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-state-change"
          @input="emit('update:reflection', ($event.target as HTMLInputElement).value)"
        >
        <div class="absolute right-sm top-1/2 -translate-y-1/2 flex items-center gap-xs">
          <button
            v-if="hasSummary"
            type="button"
            aria-label="Clear summary"
            title="Clear summary"
            class="w-lg h-lg inline-flex items-center justify-center rounded-sm text-muted hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
            @click="clearSummary"
          >
            <AppIcon name="close" class="text-body-md" />
          </button>
          <button
            type="submit"
            :disabled="!hasSummary || isSettled"
            aria-label="Settle this item with your summary"
            title="Settle · Enter"
            class="w-lg h-lg inline-flex items-center justify-center rounded-sm text-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-muted"
          >
            <AppIcon name="keyboard_return" class="text-body-md" />
          </button>
        </div>
      </form>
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
