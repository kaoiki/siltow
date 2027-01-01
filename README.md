# Siltow

Bounded English RSS reading that settles into know-how.

A quiet reader built around a finite daily queue ("today's rivulet") instead of an
infinite feed: five items at a time, drag to highlight, one-line summary, four
quick actions. Unsettled items expire quietly after seven days.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Vue 3.5 (`<script setup>` SFC) + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 (`@theme` tokens, no JS config) |
| Components | `@nuxt/ui` v4 in Vite-plugin mode (`router: false` — plain anchors) |
| Fonts | Self-hosted: Kanit, Source Code Pro, Material Symbols |
| Extras | `canvas-confetti` for the quick-action burst |

State, routing and HTTP are deliberately not installed yet: the workspace state
lives in a module-scoped composable, and there is no router (single page today).

## Getting started

```bash
pnpm install
pnpm dev       # dev server
pnpm build     # vue-tsc -b && vite build
pnpm preview   # preview the production build
```

Node `>=22.12.0` is required (Vite 8).

## Project structure

```
src/
├── App.vue                     # mounts UApp > FramedLayout > RivuletWorkspace
├── main.ts
├── assets/main.css             # design tokens (@theme) + self-hosted fonts
├── config/navigation.ts        # header nav, account menu, footer links
├── data/rivulet.ts             # demo articles + quick-tag definitions
├── composables/useRivulet.ts   # workspace store (badges, tags, highlights)
├── layouts/
│   ├── FramedLayout.vue        # header + main + footer (normal pages)
│   └── BareLayout.vue          # no chrome (privacy, terms, log in / out)
├── pages/RivuletWorkspace.vue  # two-column workspace
└── components/
    ├── common/                 # SiltowMark (logo), AppIcon (Material Symbols)
    ├── layout/                 # AppHeader, AppFooter
    └── rivulet/                # queue list, prose, selection popover, settle pane
```

## Design tokens

Every colour, radius, spacing step, type scale entry and motion curve is defined
once in `src/assets/main.css` under `@theme`, so the utilities read like the
design language: `bg-ground`, `text-on-surface`, `border-border`, `text-body-lg`,
`font-mono`, `duration-state-change`, `px-md`, `rounded-md`.

## Deploying

Vercel auto-detects Vite: build `pnpm build`, output `dist`, package manager from
`pnpm-lock.yaml`. Local secrets go in `.env` (ignored); production values belong
in the Vercel project's environment variables.

Once client-side routes exist, a `vercel.json` rewrite to `/index.html` will be
needed so deep links resolve — the header/footer currently link to `/about`,
`/privacy` and `/terms`.

## Notes

- `support/` (the static HTML design mockups) is git-ignored and not published.
- `auto-imports.d.ts` / `components.d.ts` are generated on each run and ignored.
