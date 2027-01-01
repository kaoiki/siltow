<script setup lang="ts">
import { computed } from 'vue'
import SiltowMark from '../common/SiltowMark.vue'
import { legalLinks, type FooterLink } from '../../config/navigation'
import pkg from '../../../package.json'

/** Shown at the right end of the footer, e.g. `v0.0.1` (read from package.json). */
const version = `v${pkg.version}`

const props = withDefaults(
  defineProps<{
    /**
     * `minimal` — single row, used by the workspace shell (support/index.html)
     * `full`    — the closed two-row footer, used by document pages (support/about.html)
     */
    variant?: 'minimal' | 'full'
    /** Max-width utility; defaults to `max-w-6xl` (minimal) / `max-w-5xl` (full). */
    container?: string
    tagline?: string
    /** Full variant only — the closing note above the divider. */
    note?: string
    /** Full variant only — the mono meta stamp on the right of the note. */
    meta?: string
    links?: FooterLink[]
  }>(),
  {
    variant: 'minimal',
    links: () => legalLinks,
  },
)

const resolvedContainer = computed(
  () => props.container ?? (props.variant === 'full' ? 'max-w-5xl' : 'max-w-6xl'),
)

const resolvedTagline = computed(
  () =>
    props.tagline ??
    (props.variant === 'full'
      ? 'Siltow (/ˈsɪl.toʊ/) · Quiet English RSS & knowledge settling'
      : 'Siltow (/ˈsɪl.toʊ/) · Bounded English RSS & knowledge settling'),
)

const resolvedNote = computed(
  () => props.note ?? 'Part of the Lumos ecosystem — settled Silt exports as read-only local Markdown.',
)

const resolvedMeta = computed(() => props.meta ?? 'read-only · local first')
</script>

<template>
  <footer class="border-t border-border bg-ground">
    <!-- Single-row footer -->
    <div
      v-if="variant === 'minimal'"
      class="mx-auto px-md md:px-xl py-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-sm"
      :class="resolvedContainer"
    >
      <div class="flex items-center gap-sm">
        <SiltowMark class="text-muted" :size="16" />
        <span class="font-body text-body-sm text-muted">{{ resolvedTagline }}</span>
      </div>

      <div class="flex items-center gap-lg">
        <nav aria-label="Legal" class="flex items-center gap-lg">
          <a
            v-for="link in links"
            :key="link.key"
            :href="link.href"
            class="font-body text-body-sm text-muted hover:text-on-ground transition-colors duration-state-change"
          >
            {{ link.label }}
          </a>
        </nav>
        <span class="font-mono text-mono-sm text-muted tabular-nums">{{ version }}</span>
      </div>
    </div>

    <!-- Closed two-row footer -->
    <div
      v-else
      class="mx-auto px-md md:px-xl py-lg flex flex-col gap-md"
      :class="resolvedContainer"
    >
      <div class="flex flex-wrap items-center justify-between gap-sm">
        <p class="font-body text-body-sm text-muted">{{ resolvedNote }}</p>
        <span class="font-mono text-mono-sm text-muted">{{ resolvedMeta }}</span>
      </div>

      <div
        class="pt-md border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-md"
      >
        <div class="flex items-center gap-sm">
          <SiltowMark class="text-muted" :size="16" />
          <span class="font-body text-body-sm text-muted">{{ resolvedTagline }}</span>
        </div>
        <div class="flex items-center gap-lg">
          <nav aria-label="Legal" class="flex items-center gap-lg">
            <a
              v-for="link in links"
              :key="link.key"
              :href="link.href"
              class="font-body text-body-sm text-muted hover:text-on-ground transition-colors duration-state-change"
            >
              {{ link.label }}
            </a>
          </nav>
          <span class="font-mono text-mono-sm text-muted tabular-nums">{{ version }}</span>
        </div>
      </div>
    </div>
  </footer>
</template>
