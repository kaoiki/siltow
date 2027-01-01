<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from '../common/AppIcon.vue'
import SiltowMark from '../common/SiltowMark.vue'
import {
  accountMenu as defaultMenu,
  workspaceNav as defaultNav,
  type MenuItem,
  type NavItem,
} from '../../config/navigation'

withDefaults(
  defineProps<{
    /** Max-width utility for the inner bar, e.g. `max-w-5xl` (keep it a literal so Tailwind can see it). */
    container?: string
    /** Key of the current nav item — gets the primary underline + aria-current. */
    active?: string
    nav?: NavItem[]
    menu?: MenuItem[]
    /** Mono word shown after the brand, e.g. `about`. Omit for the workspace shell. */
    suffix?: string
    homeHref?: string
    menuLabel?: string
  }>(),
  {
    container: 'max-w-6xl',
    nav: () => defaultNav,
    menu: () => defaultMenu,
    homeHref: '/',
    menuLabel: 'Account menu',
  },
)

const open = ref(false)
const wrapper = ref<HTMLElement | null>(null)
const trigger = ref<HTMLButtonElement | null>(null)

function closeMenu() {
  open.value = false
}

function onDocumentClick(event: MouseEvent) {
  if (!open.value) return
  if (wrapper.value && !wrapper.value.contains(event.target as Node)) closeMenu()
}

function onKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !open.value) return
  closeMenu()
  trigger.value?.focus()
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
  <header class="border-b border-border bg-ground">
    <div
      class="mx-auto px-md md:px-xl py-md flex items-center justify-between gap-md"
      :class="container"
    >
      <!-- Brand -->
      <a
        :href="homeHref"
        class="inline-flex items-center gap-sm text-on-ground hover:text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm shrink-0"
      >
        <SiltowMark class="text-primary" :size="20" />
        <span class="font-title text-title-md text-on-ground">Siltow</span>
        <span v-if="suffix" class="font-mono text-mono-sm text-muted">{{ suffix }}</span>
        <span v-else class="font-title text-title-md text-on-ground">/ˈsɪl.toʊ/</span>
        <span class="hidden sm:inline font-mono text-mono-sm text-muted">by Heartbeat</span>
      </a>

      <div class="flex items-center gap-md md:gap-lg">
        <!-- Primary nav -->
        <nav aria-label="Primary" class="flex items-center gap-md md:gap-lg">
          <a
            v-for="item in nav"
            :key="item.key"
            :href="item.href"
            :aria-current="item.key === active ? 'page' : undefined"
            class="font-body text-body-sm transition-colors duration-state-change pb-xs"
            :class="
              item.key === active
                ? 'text-on-ground border-b border-primary'
                : 'text-muted hover:text-on-ground'
            "
          >
            {{ item.label }}
          </a>
        </nav>

        <!-- Discreet account avatar trigger -->
        <div ref="wrapper" class="relative">
          <button
            ref="trigger"
            type="button"
            aria-haspopup="menu"
            :aria-expanded="open ? 'true' : 'false'"
            :aria-label="menuLabel"
            class="w-xl h-xl rounded-full bg-surface border border-border hover:border-primary text-muted hover:text-on-surface inline-flex items-center justify-center transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            @click.stop="open = !open"
          >
            <AppIcon name="person" class="text-body-md" />
          </button>

          <div
            v-if="open"
            role="menu"
            :aria-label="menuLabel"
            class="absolute right-0 mt-sm w-44 bg-surface-elevated border border-border rounded-md py-xs z-20"
          >
            <component
              :is="item.href ? 'a' : 'button'"
              v-for="item in menu"
              :key="item.key"
              :href="item.href"
              :type="item.href ? undefined : 'button'"
              role="menuitem"
              class="w-full text-left px-md py-sm font-label text-label-lg hover:bg-surface transition-colors duration-state-change flex items-center justify-between"
              :class="item.tone === 'primary' ? 'text-primary' : 'text-on-surface'"
              @click="closeMenu"
            >
              <span>{{ item.label }}</span>
              <AppIcon
                :name="item.icon"
                class="text-body-md"
                :class="item.tone === 'primary' ? 'text-primary' : 'text-muted'"
              />
            </component>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
