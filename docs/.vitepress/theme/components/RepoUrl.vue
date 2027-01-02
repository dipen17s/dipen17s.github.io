<script setup lang="ts">
import { ref } from 'vue'
import { INDEX_URL } from '../../constants.ts'

const copied = ref<'idle' | 'ok' | 'fail'>('idle')
async function copy() {
  try {
    await navigator.clipboard.writeText(INDEX_URL)
    copied.value = 'ok'
  } catch {
    // Older browsers / insecure contexts: fall back to a hidden textarea.
    const t = document.createElement('textarea')
    t.value = INDEX_URL
    document.body.appendChild(t)
    t.select()
    copied.value = document.execCommand('copy') ? 'ok' : 'fail'
    t.remove()
  }
  setTimeout(() => (copied.value = 'idle'), 1800)
}
</script>

<template>
  <div class="repo-url">
    <code class="url">{{ INDEX_URL }}</code>
    <button type="button" class="copy" :aria-label="'Copy repository URL'" @click="copy">
      {{ copied === 'ok' ? 'Copied' : copied === 'fail' ? 'Copy failed' : 'Copy' }}
    </button>
  </div>
</template>

<style scoped>
.repo-url { display: flex; align-items: center; gap: 8px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); border-radius: 8px; padding: 8px 8px 8px 14px; margin: 16px 0; }
.url { flex: 1; min-width: 0; overflow-x: auto; white-space: nowrap; font-size: 13px; background: none !important; padding: 0 !important; color: var(--vp-c-text-1) !important; }
.copy { flex-shrink: 0; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); color: var(--vp-c-text-1); border-radius: 6px; padding: 4px 12px; font-size: 13px; font-weight: 600; cursor: pointer; transition: border-color .2s, color .2s; }
.copy:hover { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }
.copy:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
</style>
