<script setup lang="ts">
import AppFooter from '../components/layout/AppFooter.vue'
import AppHeader from '../components/layout/AppHeader.vue'
import type { FooterLink, MenuItem, NavItem } from '../config/navigation'

/**
 * Framed shell — normal pages: top bar + content + footer.
 * Every shell prop is optional and falls back to the AppHeader/AppFooter defaults,
 * so `<FramedLayout><PageContent /></FramedLayout>` already matches the mockups.
 * Use `#header` / `#footer` slots to replace a bar outright.
 */
withDefaults(
  defineProps<{
    /* ── AppHeader passthrough ── */
    nav?: NavItem[]
    active?: string
    headerSuffix?: string
    headerMenu?: MenuItem[]
    headerContainer?: string
    homeHref?: string
    /* ── AppFooter passthrough ── */
    footerVariant?: 'minimal' | 'full'
    footerContainer?: string
    footerLinks?: FooterLink[]
  }>(),
  {
    footerVariant: 'minimal',
  },
)
</script>

<template>
  <div
    class="min-h-screen flex flex-col bg-ground text-on-ground font-body antialiased selection:bg-sage-tint selection:text-on-sage-tint"
  >
    <slot name="header">
      <AppHeader
        :nav="nav"
        :active="active"
        :suffix="headerSuffix"
        :menu="headerMenu"
        :container="headerContainer"
        :home-href="homeHref"
      />
    </slot>

    <main class="flex-1">
      <slot />
    </main>

    <slot name="footer">
      <AppFooter
        :variant="footerVariant"
        :container="footerContainer"
        :links="footerLinks"
      />
    </slot>
  </div>
</template>
