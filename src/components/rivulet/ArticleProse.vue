<script setup lang="ts">
import { computed } from 'vue'
import type { Highlight } from '../../data/rivulet'

interface Segment {
  text: string
  /** Index into `highlights`; undefined means plain text */
  hIdx?: number
}

const props = defineProps<{
  paragraphs: string[]
  highlights: Highlight[]
}>()

const emit = defineEmits<{
  'remove-highlight': [index: number]
}>()

/**
 * Splits each paragraph into plain-text / <mark> segments.
 * Mirrors the mockup: locate the quote with indexOf, keep first occurrence,
 * drop overlapping quotes.
 */
const paragraphSegments = computed(() =>
  props.paragraphs.map((text, paraIdx) => {
    const marks = props.highlights
      .map((h, hIdx) => ({ para: h.para, quote: h.quote, hIdx, pos: text.indexOf(h.quote) }))
      .filter((m) => m.para === paraIdx && m.pos !== -1)
      .sort((a, b) => a.pos - b.pos)

    const out: Segment[] = []
    let cursor = 0

    for (const m of marks) {
      if (m.pos < cursor) continue
      if (m.pos > cursor) out.push({ text: text.slice(cursor, m.pos) })
      out.push({ text: m.quote, hIdx: m.hIdx })
      cursor = m.pos + m.quote.length
    }

    if (cursor < text.length) out.push({ text: text.slice(cursor) })
    return out
  }),
)
</script>

<template>
  <div class="px-lg py-lg flex flex-col gap-md select-text">
    <p
      v-for="(segments, idx) in paragraphSegments"
      :key="idx"
      :data-para="idx"
      class="font-body text-body-lg text-on-surface max-w-prose text-pretty"
    >
      <template v-for="(seg, si) in segments" :key="si">
        <mark
          v-if="seg.hIdx !== undefined"
          class="siltow-mark"
          title="Click to remove highlight"
          @click.stop="emit('remove-highlight', seg.hIdx)"
        >
          {{ seg.text }}
        </mark>
        <template v-else>{{ seg.text }}</template>
      </template>
    </p>
  </div>
</template>
