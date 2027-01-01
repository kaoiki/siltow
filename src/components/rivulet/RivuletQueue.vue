<script setup lang="ts">
import { useRivulet } from '../../composables/useRivulet'

const { view, articles, handledCount, totalCount, isBatchComplete, select, nextBatch, badgeText } =
  useRivulet()

/** "6 min · 3d left" — the last two segments of the meta line. */
function metaTail(meta: string) {
  const parts = meta.split('·')
  return parts.length >= 2 ? parts.slice(-2).join('·').trim() : ''
}
</script>

<template>
  <section
    id="rivulet"
    aria-labelledby="rivulet-heading"
    class="bg-surface border border-border rounded-md overflow-hidden"
  >
    <div
      class="px-md py-sm border-b border-border bg-surface-elevated flex items-center justify-between gap-sm"
    >
      <h1 id="rivulet-heading" class="font-mono text-mono-sm text-on-surface">
        today's rivulet
      </h1>
      <span class="font-mono text-mono-sm text-muted tabular-nums">
        {{ handledCount }}/{{ totalCount }} handled
      </span>
    </div>

    <div
      role="group"
      aria-label="Today's bounded reading queue"
      class="divide-y divide-border"
    >
      <button
        v-for="(item, idx) in articles"
        :key="`${view.batchIdx}-${idx}`"
        type="button"
        :aria-pressed="idx === view.activeIndex ? 'true' : 'false'"
        class="rivulet-row w-full text-left px-md py-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary flex flex-col gap-xs"
        :class="
          idx === view.activeIndex ? 'bg-surface-elevated' : 'bg-surface hover:bg-surface-elevated'
        "
        @click="select(idx)"
      >
        <div class="flex items-baseline justify-between gap-sm">
          <span
            class="rivulet-row-title font-title text-title-md text-pretty"
            :class="idx === view.activeIndex ? 'text-primary' : 'text-on-surface'"
          >
            {{ item.title }}
          </span>
          <span
            class="font-mono text-mono-sm shrink-0"
            :class="
              item.state === 'settled' || item.tags.includes('bookmark')
                ? 'text-primary'
                : 'text-muted'
            "
          >
            {{ badgeText(item) }}
          </span>
        </div>

        <div class="flex items-center justify-between gap-sm">
          <span class="font-mono text-mono-sm text-muted">{{ item.domain }}</span>
          <span class="font-mono text-mono-sm text-muted tabular-nums shrink-0">
            {{ metaTail(item.meta) }}
          </span>
        </div>
      </button>
    </div>

    <div class="px-md py-sm border-t border-border bg-ground flex items-center justify-between gap-sm">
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
        :class="
          isBatchComplete ? 'text-primary border-primary' : 'text-muted border-border'
        "
        @click="nextBatch"
      >
        Next 5
      </button>
    </div>
  </section>
</template>
