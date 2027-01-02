export const OWNER = 'dipen17s'

export type Kind = 'anime' | 'manga'

export interface RepoDef {
  kind: Kind
  label: string
  repo: string
  raw: string
  /** URL the app adds */
  addUrl: string
  /** Legacy JSON index the directory reads */
  indexUrl: string
  metaUrl: string
  repoJsonUrl: string
  githubUrl: string
  sourceTree: string | null
  pkgPrefix: string
  namePrefix: RegExp
  apps: { id: string; name: string }[]
}

const raw = (repo: string) => `https://raw.githubusercontent.com/${OWNER}/${repo}/repo`

const ANIME_RAW = raw('Dion-anime-repo')
const MANGA_RAW = raw('Dion-manga-repo')

export const REPOS: Record<Kind, RepoDef> = {
  anime: {
    kind: 'anime',
    label: 'Anime',
    repo: 'Dion-anime-repo',
    raw: ANIME_RAW,
    addUrl: `${ANIME_RAW}/index.min.json`,
    indexUrl: `${ANIME_RAW}/index.min.json`,
    metaUrl: `${ANIME_RAW}/extensions-meta.json`,
    repoJsonUrl: `${ANIME_RAW}/repo.json`,
    githubUrl: `https://github.com/${OWNER}/Dion-anime-repo`,
    sourceTree: `https://github.com/${OWNER}/Dion-anime-repo/tree/main/src`,
    pkgPrefix: 'eu.kanade.tachiyomi.animeextension.',
    namePrefix: /^Aniyomi: /,
    apps: [{ id: 'anikku', name: 'Anikku' }, { id: 'aniyomi', name: 'Aniyomi' }],
  },
  manga: {
    kind: 'manga',
    label: 'Manga',
    repo: 'Dion-manga-repo',
    raw: MANGA_RAW,
    addUrl: `${MANGA_RAW}/index.pb`,
    indexUrl: `${MANGA_RAW}/index.min.json`,
    metaUrl: `${MANGA_RAW}/extensions-meta.json`,
    repoJsonUrl: `${MANGA_RAW}/repo.json`,
    githubUrl: `https://github.com/${OWNER}/Dion-manga-repo`,
    sourceTree: null,
    pkgPrefix: 'eu.kanade.tachiyomi.extension.',
    namePrefix: /^Tachiyomi: /,
    apps: [{ id: 'mihon', name: 'Mihon' }],
  },
}

export const MANGA_LEGACY_URL = REPOS.manga.indexUrl

// Kept for older imports
export const GITHUB_URL = REPOS.anime.githubUrl
export const INDEX_URL = REPOS.anime.indexUrl

export const addRepoLink = (app: string, kind: Kind = 'anime') => `${app}://add-repo?url=${encodeURIComponent(REPOS[kind].addUrl)}`
