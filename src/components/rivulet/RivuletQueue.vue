<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from '../common/AppIcon.vue'
import { useRivulet } from '../../composables/useRivulet'
import type { Article } from '../../data/rivulet'

const { view, articles, handledCount, totalCount, isBatchComplete, isHandled, select, nextBatch } =
  useRivulet()

/** "6 min · 3d left" — the last two segments of the meta line. */
function metaTail(meta: string) {
  const parts = meta.split('·')
  return parts.length >= 2 ? parts.slice(-2).join('·').trim() : ''
}

/** Everything the user did to this item, in reading order. Read-only list. */
function doneActions(item: Article) {
  const actions: string[] = []

  if (item.state === 'settled') actions.push('Settled')
  else if (item.state === 'dismissed_draft') actions.push('Dismissed · draft kept')
  else if (item.state === 'dismissed') actions.push('Dismissed')

  if (item.tags.includes('bookmark')) actions.push('Bookmarked')
  if (item.tags.includes('later')) actions.push('Read later')

  const highlights = item.highlights.length
  if (highlights > 0) actions.push(highlights === 1 ? '1 highlight' : `${highlights} highlights`)

  if (item.reflection.trim().length > 0) actions.push('Summary written')

  return actions
}

/* ── Per-row action menu ───────────────────────────────────── */
const openIdx = ref<number | null>(null)

function toggleMenu(index: number) {
  openIdx.value = openIdx.value === index ? null : index
}

function onDocumentClick(event: MouseEvent) {
  if (openIdx.value === null) return
  const target = event.target as HTMLElement | null
  if (target?.closest('[data-action-menu]')) return
  openIdx.value = null
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') openIdx.value = null
}

function onNextBatch() {
  openIdx.value = null
  nextBatch()
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <section
    id="rivulet"
    aria-labelledby="rivulet-heading"
    class="bg-surface border border-border rounded-md"
  >
    <div
      class="rounded-t-md px-md py-sm border-b border-border bg-surface-elevated flex items-center justify-between gap-sm"
    >
      <h1 id="rivulet-heading" class="font-mono text-mono-sm text-on-surface">
        today's rivulet
      </h1>
      <span class="font-mono text-mono-sm text-muted tabular-nums">
        {{ handledCount }}/{{ totalCount }} handled
      </span>
    </div>

    <div role="group" aria-label="Today's bounded reading queue" class="divide-y divide-border">
      <div
        v-for="(item, idx) in articles"
        :key="`${view.batchIdx}-${idx}`"
        class="rivulet-row relative transition-colors duration-state-change"
        :class="
          idx === view.activeIndex ? 'bg-surface-elevated' : 'bg-surface hover:bg-surface-elevated'
        "
      >
        <button
          type="button"
          :aria-pressed="idx === view.activeIndex ? 'true' : 'false'"
          class="w-full text-left px-md py-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary flex flex-col gap-xs"
          @click="select(idx)"
        >
          <span
            class="rivulet-row-title font-title text-title-md truncate pr-xl"
            :class="idx === view.activeIndex ? 'text-primary' : 'text-on-surface'"
            :title="item.title"
          >
            {{ item.title }}
          </span>

          <span class="flex items-center justify-between gap-sm">
            <span class="min-w-0 truncate font-mono text-mono-sm text-muted">
              {{ item.domain }}
            </span>
            <span class="shrink-0 font-mono text-mono-sm text-muted tabular-nums">
              {{ metaTail(item.meta) }}
            </span>
          </span>
        </button>

        <!-- Anchored to the right edge so the icon lines up with the header count and the TTL -->
        <div class="absolute right-md top-md" data-action-menu>
          <div class="relative">
            <button
              v-if="isHandled(item)"
              type="button"
              :aria-expanded="openIdx === idx ? 'true' : 'false'"
              aria-label="Show what was done on this item"
              title="Show what was done"
              class="w-lg h-lg inline-flex items-center justify-end rounded-sm hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
              :class="item.state === 'settled' ? 'text-primary' : 'text-muted'"
              @click="toggleMenu(idx)"
            >
              <AppIcon name="task_alt" class="text-body-md" />
            </button>

            <div
              v-if="openIdx === idx"
              class="absolute right-0 w-52 bg-surface-elevated border border-border rounded-md py-xs z-20"
              :class="idx === articles.length - 1 ? 'bottom-full mb-xs' : 'top-full mt-xs'"
            >
              <span
                v-for="(action, ai) in doneActions(item)"
                :key="ai"
                class="block px-md py-xs font-mono text-mono-sm text-on-surface whitespace-nowrap"
              >
                {{ action }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      class="rounded-b-md px-md py-sm border-t border-border bg-ground flex items-center justify-between gap-sm"
    >
      <span class="font-mono text-mono-sm text-muted">
        {{
          isBatchComplete
            ? 'Batch complete · ready for next 5'
            : "End of today's rivulet · ttl 7d"
        }}
      </span>
      <button
        type="button"
        class="font-mono text-mono-sm hover:text-primary border bg-surface px-sm py-xs rounded-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        :class="isBatchComplete ? 'text-primary border-primary' : 'text-muted border-border'"
        @click="onNextBatch"
      >
        Next 5
      </button>
    </div>
  </section>
</template>
