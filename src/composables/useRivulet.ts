import { computed, reactive } from 'vue'
import { rivuletBatches, type Article, type TagKey } from '../data/rivulet'

/**
 * Rivulet workspace store — module-scoped singleton (no pinia yet).
 * Ports the imperative state machine from support/index.html to reactive state.
 */

const batches = reactive<Article[][]>(rivuletBatches)
const view = reactive({ batchIdx: 0, activeIndex: 0 })

/** An item counts as drafted when it carries a highlight or a summary line. */
function hasDraft(item: Article) {
  return item.highlights.length > 0 || item.reflection.trim().length > 0
}

/** Unsettled drafts are kept when an item leaves the queue, so they still count. */
function isHandled(item: Article) {
  return hasDraft(item) || item.tags.length > 0 || item.state !== 'unread'
}

/** Badge priority: settled > draft kept > dismissed > bookmarked > later. */
function badgeText(item: Article) {
  if (item.state === 'settled') return 'settled'
  if (item.state === 'dismissed_draft') return 'draft kept'
  if (item.state === 'dismissed') return 'dismissed'
  if (item.tags.includes('bookmark')) return 'bookmarked'
  if (item.tags.includes('later')) return 'later'
  return ''
}

const articles = computed(() => batches[view.batchIdx])
const activeArticle = computed(() => articles.value[view.activeIndex])
const handledCount = computed(() => articles.value.filter(isHandled).length)
const totalCount = computed(() => articles.value.length)
const isBatchComplete = computed(
  () => totalCount.value > 0 && handledCount.value === totalCount.value,
)

function select(index: number) {
  view.activeIndex = index
}

function nextBatch() {
  view.batchIdx = (view.batchIdx + 1) % batches.length
  view.activeIndex = 0
}

function addHighlight(para: number, quote: string) {
  const item = activeArticle.value
  if (!item) return
  if (item.highlights.some((h) => h.para === para && h.quote === quote)) return
  item.highlights.push({ para, quote })
}

function removeHighlight(index: number) {
  activeArticle.value?.highlights.splice(index, 1)
}

function setReflection(text: string) {
  const item = activeArticle.value
  if (item) item.reflection = text
}

/** Settle the active item from its summary line. Idempotent: returns false if already settled. */
function settle() {
  const item = activeArticle.value
  if (!item) return false
  if (item.state === 'settled' && item.tags.includes('settle')) return false
  if (!item.tags.includes('settle')) item.tags.push('settle')
  item.state = 'settled'
  return true
}

function toggleTag(tag: TagKey) {
  const item = activeArticle.value
  if (!item) return

  const pos = item.tags.indexOf(tag)
  const nowActive = pos === -1
  if (nowActive) item.tags.push(tag)
  else item.tags.splice(pos, 1)

  if (tag === 'settle') {
    item.state = nowActive ? 'settled' : 'unread'
  } else if (tag === 'dismiss') {
    if (nowActive) item.state = hasDraft(item) ? 'dismissed_draft' : 'dismissed'
    else item.state = 'unread'
  }
}

export function useRivulet() {
  return {
    view,
    articles,
    activeArticle,
    handledCount,
    totalCount,
    isBatchComplete,
    select,
    nextBatch,
    addHighlight,
    removeHighlight,
    setReflection,
    settle,
    toggleTag,
    hasDraft,
    isHandled,
    badgeText,
  }
}
