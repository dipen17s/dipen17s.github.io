<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref } from 'vue'
import { REPOS, type Kind } from '../../constants.ts'

const props = withDefaults(defineProps<{ kind?: Kind }>(), { kind: 'anime' })
const repo = REPOS[props.kind]

interface IndexSource { name: string; lang: string; id: string; baseUrl?: string }
interface IndexEntry { name: string; pkg: string; apk: string; lang: string; code: number; version: string; nsfw: number; sources?: IndexSource[] }
interface Row {
  id: string; name: string; pkg: string; shortPkg: string; lang: string; version: string; nsfw: boolean
  iconUrl: string; apkUrl: string; sourceUrl: string | null; description: string
}

const CACHE_KEY = `dion-ext-index-v2-${props.kind}`
const CACHE_MS = 10 * 60 * 1000

const rows = ref<Row[]>([])
const status = ref<'loading' | 'ready' | 'error'>('loading')
const errorText = ref('')
const filters = reactive({ search: '', lang: '', content: 'all', sort: 'asc' })

function langName(code: string) {
  if (code === 'all') return 'All languages'
  try { return new Intl.DisplayNames(['en'], { type: 'language' }).of(code) ?? code } catch { return code }
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: 'no-cache' })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

async function load(force = false) {
  status.value = 'loading'
  try {
    let data: { index: IndexEntry[]; meta: Record<string, { description?: string }> } | null = null
    if (!force) {
      const cached = sessionStorage.getItem(CACHE_KEY)
      if (cached) {
        const parsed = JSON.parse(cached)
        if (Date.now() - parsed.at < CACHE_MS) data = parsed.data
      }
    }
    if (!data) {
      const [index, meta] = await Promise.all([
        getJson<IndexEntry[]>(repo.indexUrl),
        getJson<Record<string, { description?: string }>>(repo.metaUrl).catch(() => ({})),
      ])
      if (!Array.isArray(index)) throw new Error('Unexpected index format')
      data = { index, meta }
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }))
    }
    rows.value = data.index.map((e) => {
      const module = e.pkg.split('.').pop() ?? e.pkg
      const src = e.sources?.[0]
      return {
        id: props.kind === 'anime' ? (src?.id ?? e.pkg) : `manga-${src?.id ?? e.pkg}`,
        name: src?.name ?? e.name.replace(repo.namePrefix, ''),
        pkg: e.pkg,
        shortPkg: e.pkg.replace(repo.pkgPrefix, ''),
        lang: src?.lang ?? e.lang ?? 'all',
        version: e.version,
        nsfw: e.nsfw === 1,
        iconUrl: `${repo.raw}/icon/${e.pkg}.png`,
        apkUrl: `${repo.raw}/apk/${e.apk}`,
        sourceUrl: repo.sourceTree ? `${repo.sourceTree}/${e.lang}/${module}` : null,
        description: data!.meta[module]?.description ?? '',
      }
    })
    status.value = 'ready'
    if (location.hash) {
      await nextTick()
      document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'smooth' })
    }
  } catch (e: any) {
    errorText.value = e?.message ?? String(e)
    status.value = 'error'
  }
}

onMounted(() => load())

const languages = computed(() => [...new Set(rows.value.map((r) => r.lang))].sort((a, b) => langName(a).localeCompare(langName(b))))

const filtered = computed(() => {
  const q = filters.search.trim().toLowerCase()
  let list = rows.value.filter((r) =>
    (!filters.lang || r.lang === filters.lang)
    && (filters.content === 'all' || (filters.content === 'nsfw') === r.nsfw)
    && (!q || r.name.toLowerCase().includes(q) || r.shortPkg.includes(q) || r.description.toLowerCase().includes(q)),
  )
  list = [...list].sort((a, b) => a.name.localeCompare(b.name))
  if (filters.sort === 'desc') list.reverse()
  return list
})

const groups = computed(() => {
  const map = new Map<string, Row[]>()
  for (const r of filtered.value) {
    if (!map.has(r.lang)) map.set(r.lang, [])
    map.get(r.lang)!.push(r)
  }
  return [...map].map(([lang, items]) => ({ lang, items }))
})

function reset() { Object.assign(filters, { search: '', lang: '', content: 'all', sort: 'asc' }) }
const hasFilters = computed(() => filters.search || filters.lang || filters.content !== 'all')
</script>

<template>
  <div class="ext-dir">
    <form class="filters" role="search" @submit.prevent>
      <label class="field wide">
        <span>Search</span>
        <span class="input-wrap">
          <input v-model="filters.search" type="search" placeholder="Search by name or package…" aria-label="Search extensions">
          <button v-if="filters.search" type="button" class="clear" aria-label="Clear search" @click="filters.search = ''">×</button>
        </span>
      </label>
      <label class="field">
        <span>Language</span>
        <select v-model="filters.lang" aria-label="Filter by language">
          <option value="">All languages</option>
          <option v-for="l in languages" :key="l" :value="l">{{ langName(l) }}</option>
        </select>
      </label>
      <label class="field">
        <span>Content</span>
        <select v-model="filters.content" aria-label="Filter by content">
          <option value="all">All</option>
          <option value="safe">Safe</option>
          <option value="nsfw">18+</option>
        </select>
      </label>
      <label class="field">
        <span>Sort</span>
        <select v-model="filters.sort" aria-label="Sort">
          <option value="asc">A to Z</option>
          <option value="desc">Z to A</option>
        </select>
      </label>
    </form>

    <div v-if="status === 'loading'" class="state" aria-live="polite">
      <span class="spinner" aria-hidden="true" /> Loading extensions…
    </div>

    <div v-else-if="status === 'error'" class="custom-block danger">
      <p class="custom-block-title">Couldn't load the extension list</p>
      <p>The repository index didn't respond. <code>{{ errorText }}</code></p>
      <p><button type="button" class="retry" @click="load(true)">Try again</button></p>
    </div>

    <template v-else>
      <div v-if="!filtered.length" class="state">
        No extensions match these filters.
        <button v-if="hasFilters" type="button" class="retry" @click="reset">Clear filters</button>
      </div>

      <section v-for="(g, gi) in groups" :key="g.lang" class="group">
        <h2 :id="kind === 'anime' ? `lang-${g.lang}` : `manga-lang-${g.lang}`">
          <span>{{ langName(g.lang) }}</span>
          <span v-if="gi === 0" class="total"><b>{{ filtered.length }}</b> of {{ rows.length }} extensions</span>
        </h2>

        <div v-for="r in g.items" :id="r.id" :key="r.pkg" class="extension" tabindex="-1">
          <a :href="`#${r.id}`" class="anchor" aria-hidden="true">#</a>
          <img class="icon" :src="r.iconUrl" width="42" height="42" alt="" loading="lazy" @error="($event.target as HTMLImageElement).style.visibility = 'hidden'">
          <div class="text">
            <div class="upper">{{ r.name }}</div>
            <div v-if="r.description" class="desc">{{ r.description }}</div>
            <div class="lower">{{ r.shortPkg }}</div>
          </div>
          <Badge :type="r.nsfw ? 'danger' : 'tip'" :text="`${r.nsfw ? '18+' : 'Safe'} · v${r.version}`" />
          <a v-if="r.sourceUrl" :href="r.sourceUrl" class="icon-btn" title="Source code" aria-label="Source code" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M8.7 15.9 4.8 12l3.9-3.9L7.3 6.7 2 12l5.3 5.3zm6.6 0 3.9-3.9-3.9-3.9 1.4-1.4L22 12l-5.3 5.3z" /></svg>
          </a>
          <a :href="r.apkUrl" class="icon-btn download" title="Download APK" aria-label="Download APK">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M5 20h14v-2H5zm7-3 6-6-1.4-1.4-3.6 3.6V4h-2v9.2L7.4 9.6 6 11z" /></svg>
          </a>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.filters { display: grid; grid-template-columns: 1fr; gap: 12px; margin: 20px 0 8px; }
@media (min-width: 640px) { .filters { grid-template-columns: 2fr 1fr 1fr 1fr; } }
.field { display: flex; flex-direction: column; gap: 4px; font-size: 13px; font-weight: 600; color: var(--vp-c-text-2); }
.input-wrap { position: relative; display: flex; }
.field input, .field select {
  width: 100%; height: 38px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); font-size: 14px; font-weight: 400; transition: border-color .2s;
}
.field select { appearance: auto; }
.field input:focus, .field select:focus { outline: none; border-color: var(--vp-c-brand-1); }
.field input::-webkit-search-cancel-button { display: none; }
.clear { position: absolute; right: 6px; top: 50%; transform: translateY(-50%); width: 26px; height: 26px; border-radius: 50%; font-size: 18px; line-height: 1; color: var(--vp-c-text-2); }
.clear:hover { background: var(--vp-c-default-soft); color: var(--vp-c-text-1); }
.state { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 32px 0; color: var(--vp-c-text-2); }
.spinner { width: 18px; height: 18px; border: 2px solid var(--vp-c-divider); border-top-color: var(--vp-c-brand-1); border-radius: 50%; animation: spin .8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.retry { border: 1px solid var(--vp-c-divider); border-radius: 6px; padding: 2px 12px; font-weight: 600; color: var(--vp-c-brand-1); }
.retry:hover { border-color: var(--vp-c-brand-1); }

.group h2 { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.total { font-size: 14px; font-weight: 400; color: var(--vp-c-text-2); }
.total b { color: var(--vp-c-brand-1); }

.extension {
  position: relative; display: flex; align-items: center; gap: 0.675rem;
  width: calc(100% + 1em); padding: 0.5em; margin: 0.8em -0.5em; border-radius: 8px;
  scroll-margin-top: calc(var(--vp-nav-height) + 24px); transition: background-color .25s;
}
.extension:hover { background-color: var(--vp-c-bg-soft); }
.extension:target, .extension:focus { background-color: var(--vp-c-brand-soft); outline: none; }
.anchor { position: absolute; left: 0; margin-left: -1em; font-size: 1.4em; opacity: 0; }
.extension:hover .anchor, .anchor:focus-visible { opacity: 1; }
.icon { flex-shrink: 0; border-radius: 10px; }
.text { flex-grow: 1; min-width: 0; }
.upper { color: var(--vp-c-text-1); font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.desc { color: var(--vp-c-text-2); font-size: 0.85rem; line-height: 1.3rem; }
.lower { color: var(--vp-c-text-3); font-family: var(--vp-font-family-mono); font-size: 0.75rem; line-height: 1rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.extension :deep(.VPBadge) { flex-shrink: 0; white-space: nowrap; margin: 0; transform: none; }
.icon-btn { display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px; flex-shrink: 0; border-radius: 6px; color: var(--vp-c-text-2); transition: color .2s, background-color .2s; }
.icon-btn:hover { color: var(--vp-c-brand-1); background: var(--vp-c-default-soft); text-decoration: none !important; }
.icon-btn.download { color: var(--vp-c-brand-1); }
.icon-btn:focus-visible { outline: 2px solid var(--vp-c-brand-1); }

@media (max-width: 767px) {
  .anchor { display: none; }
  .extension { border: 1px solid var(--vp-c-divider); width: 100%; margin: 0.8em 0; flex-wrap: wrap; }
  .text { flex-basis: calc(100% - 60px); }
  .extension :deep(.VPBadge) { margin-left: 52px; margin-right: auto; }
}
</style>
