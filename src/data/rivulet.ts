/**
 * Hard-coded Rivulet demo data — carried over 1:1 from support/index.html.
 * Two batches of five; `Next 5` cycles through them until a real feed exists.
 */

export type TagKey = 'bookmark' | 'later' | 'settle' | 'dismiss'

export type ArticleState = 'unread' | 'settled' | 'dismissed' | 'dismissed_draft'

export interface Highlight {
  /** Index of the paragraph the quote lives in */
  para: number
  quote: string
}

export interface Article {
  title: string
  domain: string
  meta: string
  paragraphs: string[]
  highlights: Highlight[]
  reflection: string
  tags: TagKey[]
  state: ArticleState
}

export interface QuickTagDef {
  key: TagKey
  label: string
}

export const quickTags: QuickTagDef[] = [
  { key: 'bookmark', label: 'Bookmark' },
  { key: 'later', label: 'Read later' },
  { key: 'settle', label: 'Settle' },
  { key: 'dismiss', label: 'Dismiss' },
]

export const rivuletBatches: Article[][] = [
  [
    {
      title: 'Local-First Software',
      domain: 'inkandswitch.com',
      meta: 'inkandswitch.com · Martin Kleppmann et al. · 6 min · 3d left',
      paragraphs: [
        'Cloud applications gave us seamless collaboration across devices, but they quietly took away ownership of the files we create. When a service shuts down or changes its pricing, years of accumulated work can become inaccessible overnight.',
        'Software should preserve user agency by keeping files readable on local disk long after the vendor disappears. In practice, this means treating the local filesystem as the primary source of truth and treating the network as an optional sync layer rather than a gatekeeper.',
        'Tools built on open, inspectable formats age gracefully. Even if the original interface stops running on future operating systems, plain text and standard data files remain legible to any editor you choose.',
      ],
      highlights: [
        {
          para: 1,
          quote:
            'Software should preserve user agency by keeping files readable on local disk long after the vendor disappears.',
        },
      ],
      reflection: 'Plain-text formats outlive the applications that wrote them.',
      tags: [],
      state: 'unread',
    },
    {
      title: 'Why SQLite Is Everywhere',
      domain: 'sqlite.org',
      meta: 'sqlite.org · D. Richard Hipp · 4 min · 5d left',
      paragraphs: [
        'Most developers reach for a client-server database out of habit, introducing network hops, connection pools, and operational overhead before a single user arrives.',
        'A single-file embedded database removes an entire class of operational failure while remaining fast enough for most workloads. Because the database lives alongside the application process, backups are just file copies and local testing mirrors production.',
        'Simplicity compounds over time: fewer moving parts mean fewer midnight pages and more energy for the core problem.',
      ],
      highlights: [
        {
          para: 1,
          quote:
            'A single-file embedded database removes an entire class of operational failure while remaining fast enough for most workloads.',
        },
      ],
      reflection: 'Single-file storage eliminates coordination overhead for local tools.',
      tags: [],
      state: 'unread',
    },
    {
      title: 'Notes on Plain-Text Archiving',
      domain: 'danluu.com',
      meta: 'danluu.com · Dan Luu · 5 min · 2d left',
      paragraphs: [
        'Binary note formats lock your thinking behind proprietary renderers that inevitably drift out of maintenance within a decade.',
        'If a note cannot be grepped from a terminal, it will be harder to trust ten years from now. Keeping each settled idea in a short, dated Markdown file makes your archive portable across any operating system.',
        'The constraint of plain text also discourages decorative formatting, keeping attention on clear sentences and concrete next steps.',
      ],
      highlights: [
        {
          para: 1,
          quote: 'If a note cannot be grepped from a terminal, it will be harder to trust ten years from now.',
        },
      ],
      reflection: 'Grep-friendly Markdown keeps personal archives durable over decades.',
      tags: [],
      state: 'unread',
    },
    {
      title: 'Designing Quiet Tools for Thought',
      domain: 'worksinprogress.co',
      meta: 'worksinprogress.co · Editorial · 7 min · 6d left',
      paragraphs: [
        'Modern feeds optimize for retention through infinite scroll, notification badges, and algorithmic urgency—all of which fragment sustained attention.',
        'Bounded queues respect human working memory by making the end of a reading session explicit and visible. When an inbox caps itself and lets stale items expire, reading shifts from obligation back to deliberate inquiry.',
        'Calm software does not compete for your eyes; it waits quietly until you sit down to think.',
      ],
      highlights: [
        {
          para: 1,
          quote:
            'Bounded queues respect human working memory by making the end of a reading session explicit and visible.',
        },
      ],
      reflection: 'Visible boundaries turn reading from compulsion into deliberate choice.',
      tags: [],
      state: 'unread',
    },
    {
      title: 'Small Web Protocols & Longevity',
      domain: 'maggieappleton.com',
      meta: 'maggieappleton.com · Maggie Appleton · 5 min · 1d left',
      paragraphs: [
        'RSS and Atom survived two decades of platform churn precisely because they are simple XML documents served over plain HTTP.',
        'Open syndication lets independent writers publish once and reach readers without algorithmic middlemen. Pairing RSS with a quiet settling habit turns fleeting articles into durable personal reference.',
        'Resilient ecosystems are built from small, loosely coupled standards rather than monolithic platforms.',
      ],
      highlights: [
        {
          para: 1,
          quote:
            'Open syndication lets independent writers publish once and reach readers without algorithmic middlemen.',
        },
      ],
      reflection: 'Simple syndication protocols outlast social platforms.',
      tags: [],
      state: 'unread',
    },
  ],
  [
    {
      title: 'Backpressure in Streaming Systems',
      domain: 'martin.kleppmann.com',
      meta: 'martin.kleppmann.com · Martin Kleppmann · 6 min · 7d left',
      paragraphs: [
        'Unbounded queues hide overload until memory runs out or tail latency collapses under retries.',
        'Explicit backpressure lets slow consumers signal upstream producers so work stays proportional to real capacity.',
        'In personal reading, a fixed daily rivulet plays the same role as bounded buffers in systems code.',
      ],
      highlights: [],
      reflection: '',
      tags: [],
      state: 'unread',
    },
    {
      title: 'Why SQLite Is Everywhere',
      domain: 'sqlite.org',
      meta: 'sqlite.org · D. Richard Hipp · 4 min · 7d left',
      paragraphs: [
        'Most developers reach for a client-server database out of habit, introducing network hops, connection pools, and operational overhead before a single user arrives.',
        'A single-file embedded database removes an entire class of operational failure while remaining fast enough for most workloads.',
        'MVP batches intentionally tolerate occasional repeats rather than over-engineering deduplication.',
      ],
      highlights: [],
      reflection: '',
      tags: [],
      state: 'unread',
    },
    {
      title: 'Designing for Reversible Decisions',
      domain: 'jvns.ca',
      meta: 'jvns.ca · Julia Evans · 5 min · 7d left',
      paragraphs: [
        'Destructive buttons create hesitation; reversible states encourage people to triage quickly.',
        'Keeping highlights and one-line summaries in draft when an item leaves the queue protects earlier effort.',
        'Quiet software treats archiving as a state change, not an eraser.',
      ],
      highlights: [],
      reflection: '',
      tags: [],
      state: 'unread',
    },
    {
      title: 'Reading Technical Papers Slowly',
      domain: 'brooker.co.za',
      meta: 'brooker.co.za · Marc Brooker · 6 min · 7d left',
      paragraphs: [
        'Skimming ten abstracts rarely changes how you build; reading one section with a single sentence in your own words does.',
        'Short summaries force you to notice where your mental model is still fuzzy.',
        'A small archive of settled notes beats a thousand unread bookmarks.',
      ],
      highlights: [],
      reflection: '',
      tags: [],
      state: 'unread',
    },
    {
      title: 'Static Site Longevity in 2026',
      domain: 'simonwillison.net',
      meta: 'simonwillison.net · Simon Willison · 4 min · 7d left',
      paragraphs: [
        'Plain HTML and Markdown files remain readable with almost zero runtime assumptions.',
        'When export formats stay simple, downstream tools can evolve without migrations.',
        'Keep the sediment layer boring so your attention stays on the work.',
      ],
      highlights: [],
      reflection: '',
      tags: [],
      state: 'unread',
    },
  ],
]
