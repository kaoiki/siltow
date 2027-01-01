<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import AppIcon from '../common/AppIcon.vue'
import ArticleProse from './ArticleProse.vue'
import SelectionPopover from './SelectionPopover.vue'
import SettlePane from './SettlePane.vue'
import { useRivulet } from '../../composables/useRivulet'
import type { TagKey } from '../../data/rivulet'

const { activeArticle, addHighlight, removeHighlight, setReflection, settle, toggleTag } =
  useRivulet()

/* ── Status line ───────────────────────────────────────────── */
const status = computed(() => {
  const state = activeArticle.value.state
  if (state === 'settled') return { text: 'Settled to Silt', primary: true }
  if (state === 'dismissed_draft') return { text: 'Dismissed · draft kept', primary: false }
  if (state === 'dismissed') return { text: 'Dismissed', primary: false }
  return null
})

const highlightCountText = computed(() => {
  const count = activeArticle.value.highlights.length
  return count === 1 ? '1 highlight' : `${count} highlights`
})

/* ── Selection → highlight popover ─────────────────────────── */
interface PendingSelection {
  para: number
  quote: string
}

const proseEl = ref<HTMLElement | null>(null)
const pending = ref<PendingSelection | null>(null)
const popX = ref(0)
const popY = ref(0)

function hidePopover() {
  pending.value = null
}

function onProseMouseUp() {
  // Let the browser finish the selection before reading it.
  window.setTimeout(() => {
    const selection = window.getSelection()
    if (!selection || selection.isCollapsed || !selection.rangeCount) {
      hidePopover()
      return
    }

    const quote = selection.toString().replace(/\s+/g, ' ').trim()
    if (!quote || quote.length < 3) {
      hidePopover()
      return
    }

    const range = selection.getRangeAt(0)
    const startEl =
      range.startContainer.nodeType === 1
        ? (range.startContainer as Element)
        : range.startContainer.parentElement
    const endEl =
      range.endContainer.nodeType === 1
        ? (range.endContainer as Element)
        : range.endContainer.parentElement

    const pStart = startEl?.closest('p[data-para]')
    const pEnd = endEl?.closest('p[data-para]')
    // Highlights must stay inside a single paragraph.
    if (!pStart || pStart !== pEnd) {
      hidePopover()
      return
    }

    const rect = range.getBoundingClientRect()
    pending.value = { para: Number(pStart.getAttribute('data-para')), quote }
    popY.value = Math.max(8, rect.top - 34)
    popX.value = Math.min(window.innerWidth - 96, Math.max(8, rect.left + rect.width / 2 - 36))
  }, 0)
}

function applyHighlight() {
  if (!pending.value) return
  addHighlight(pending.value.para, pending.value.quote)
  window.getSelection()?.removeAllRanges()
  hidePopover()
}

function onDocumentMouseDown(event: MouseEvent) {
  if (!pending.value) return
  if (proseEl.value?.contains(event.target as Node)) return
  hidePopover()
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') hidePopover()
}

onMounted(() => {
  document.addEventListener('mousedown', onDocumentMouseDown)
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onDocumentMouseDown)
  document.removeEventListener('keydown', onKeydown)
})

// Switching items drops any half-finished selection.
watch(activeArticle, hidePopover)

function onToggleTag(tag: TagKey) {
  toggleTag(tag)
}
</script>

<template>
  <article
    aria-labelledby="reader-title"
    class="relative bg-surface border border-border rounded-md overflow-hidden flex flex-col"
  >
    <SelectionPopover v-if="pending" :x="popX" :y="popY" @highlight="applyHighlight" />

    <!-- Article header -->
    <div class="px-lg py-lg border-b border-border flex flex-col gap-sm">
      <div class="flex flex-wrap items-center justify-between gap-sm">
        <span class="font-mono text-mono-sm text-muted tabular-nums">
          {{ activeArticle.meta }}
        </span>
        <span
          v-if="status"
          class="font-mono text-mono-sm"
          :class="status.primary ? 'text-primary' : 'text-muted'"
        >
          {{ status.text }}
        </span>
      </div>

      <h2
        id="reader-title"
        class="font-headline text-headline-md md:text-headline-lg text-on-ground text-balance"
      >
        {{ activeArticle.title }}
      </h2>

      <div class="pt-xs flex flex-wrap items-center justify-between gap-sm">
        <span class="font-mono text-mono-sm text-muted inline-flex items-center gap-xs">
          <AppIcon name="ink_highlighter" class="text-primary text-body-sm" />
          <span>Drag to highlight · click a highlight to remove</span>
        </span>
        <span class="font-mono text-mono-sm text-primary tabular-nums">
          {{ highlightCountText }}
        </span>
      </div>
    </div>

    <!-- Readable prose -->
    <div ref="proseEl" @mouseup="onProseMouseUp">
      <ArticleProse
        :paragraphs="activeArticle.paragraphs"
        :highlights="activeArticle.highlights"
        @remove-highlight="removeHighlight"
      />
    </div>

    <!-- Settle pane -->
    <SettlePane
      :reflection="activeArticle.reflection"
      :tags="activeArticle.tags"
      @update:reflection="setReflection"
      @toggle-tag="onToggleTag"
      @settle="settle"
    />
  </article>
</template>
