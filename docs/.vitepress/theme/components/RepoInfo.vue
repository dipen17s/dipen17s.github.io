<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { GITHUB_URL, INDEX_URL, REPO_JSON_URL } from '../../constants.ts'

const meta = ref<{ name?: string; website?: string; signingKeyFingerprint?: string } | null>(null)
const count = ref<number | null>(null)
const failed = ref(false)

onMounted(async () => {
  try {
    const [r, i] = await Promise.all([fetch(REPO_JSON_URL), fetch(INDEX_URL)])
    if (!r.ok || !i.ok) throw new Error()
    meta.value = (await r.json()).meta ?? {}
    count.value = (await i.json()).length
  } catch { failed.value = true }
})
</script>

<template>
  <table class="repo-info">
    <tbody>
      <tr><th>Repository</th><td><a :href="GITHUB_URL">dipen17s/Dion-anime-repo</a></td></tr>
      <tr><th>Repository name</th><td>{{ meta?.name ?? (failed ? 'Unavailable' : 'Loading…') }}</td></tr>
      <tr><th>Extensions</th><td>{{ count ?? (failed ? 'Unavailable' : 'Loading…') }}</td></tr>
      <tr><th>Index</th><td><a :href="INDEX_URL">index.min.json</a></td></tr>
      <tr v-if="meta?.signingKeyFingerprint"><th>Signing key (SHA-256)</th><td><code class="fp">{{ meta.signingKeyFingerprint }}</code></td></tr>
    </tbody>
  </table>
</template>

<style scoped>
.repo-info { display: table; width: 100%; }
.repo-info th { text-align: left; white-space: nowrap; width: 1%; }
.fp { word-break: break-all; white-space: normal; }
</style>
