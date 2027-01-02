<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { addRepoLink, REPOS, type Kind } from '../../constants.ts'

const props = withDefaults(defineProps<{ kind?: Kind }>(), { kind: 'anime' })
const repo = computed(() => REPOS[props.kind])
const isAndroid = ref(true)
onMounted(() => { isAndroid.value = /android/i.test(navigator.userAgent) })
const appNames = computed(() => repo.value.apps.map((a) => a.name).join(' and '))
</script>

<template>
  <div class="add-repo">
    <div v-if="!isAndroid" class="custom-block warning">
      <p class="custom-block-title">Open this page on your Android phone</p>
      <p>{{ appNames }} {{ repo.apps.length > 1 ? 'are Android apps' : 'is an Android app' }}. The {{ repo.apps.length > 1 ? 'buttons' : 'button' }} below only {{ repo.apps.length > 1 ? 'work' : 'works' }} on a phone with {{ repo.apps.length > 1 ? 'one of them' : 'it' }} installed. You can still copy the repository URL and add it manually.</p>
    </div>
    <div class="action-buttons">
      <a v-for="(a, i) in repo.apps" :key="a.id" class="action-button" :class="i === 0 ? 'primary' : 'secondary'" :href="addRepoLink(a.id, kind)">Add to {{ a.name }}</a>
    </div>
    <span class="small-note">Tapping a button opens the app and asks you to confirm the new repository.</span>
  </div>
</template>
