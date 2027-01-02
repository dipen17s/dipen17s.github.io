<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { OWNER, REPOS, type Kind } from '../../constants.ts'

const props = withDefaults(defineProps<{ kind?: Kind }>(), { kind: 'anime' })
const repo = computed(() => REPOS[props.kind])

const meta = ref<{ name?: string; website?: string; signingKeyFingerprint?: string } | null>(null)
const count = ref<number | null>(null)
const failed = ref(false)

onMounted(async () => {
  try {
    const [r, i] = await Promise.all([fetch(repo.value.repoJsonUrl), fetch(repo.value.indexUrl)])
    if (!r.ok || !i.ok) throw new Error()
    meta.value = (await r.json()).meta ?? {}
    count.value = (await i.json()).length
  } catch { failed.value = true }
})
</script>

<template>
  <table class="repo-info">
    <tbody>
      <tr><th>Repository</th><td><a :href="repo.githubUrl">{{ OWNER }}/{{ repo.repo }}</a></td></tr>
      <tr><th>Repository name</th><td>{{ meta?.name ?? (failed ? 'Unavailable' : 'Loading…') }}</td></tr>
      <tr><th>Apps</th><td>{{ repo.apps.map((a) => a.name).join(', ') }}</td></tr>
      <tr><th>Extensions</th><td>{{ count ?? (failed ? 'Unavailable' : 'Loading…') }}</td></tr>
      <tr><th>Index</th><td><a :href="repo.addUrl">{{ repo.addUrl.split('/').pop() }}</a></td></tr>
      <tr v-if="meta?.signingKeyFingerprint"><th>Signing key (SHA-256)</th><td><code class="fp">{{ meta.signingKeyFingerprint }}</code></td></tr>
    </tbody>
  </table>
</template>

<style scoped>
.repo-info { display: table; width: 100%; }
.repo-info th { text-align: left; white-space: nowrap; width: 1%; }
.fp { word-break: break-all; white-space: normal; }
</style>
