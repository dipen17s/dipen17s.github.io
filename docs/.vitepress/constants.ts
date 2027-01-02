export const OWNER = 'dipen17s'
export const REPO = 'Dion-anime-repo'
export const REPO_BRANCH = 'repo'
export const SOURCE_BRANCH = 'main'
export const RAW = `https://raw.githubusercontent.com/${OWNER}/${REPO}/${REPO_BRANCH}`
export const INDEX_URL = `${RAW}/index.min.json`
export const META_URL = `${RAW}/extensions-meta.json`
export const REPO_JSON_URL = `${RAW}/repo.json`
export const GITHUB_URL = `https://github.com/${OWNER}/${REPO}`
export const SOURCE_TREE = `${GITHUB_URL}/tree/${SOURCE_BRANCH}/src`
export const COMMITS_URL = `${GITHUB_URL}/commits/${REPO_BRANCH}`
export const addRepoLink = (app: 'anikku' | 'aniyomi') => `${app}://add-repo?url=${encodeURIComponent(INDEX_URL)}`
