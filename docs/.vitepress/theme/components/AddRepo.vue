<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { addRepoLink } from '../../constants.ts'

const isAndroid = ref(true)
onMounted(() => { isAndroid.value = /android/i.test(navigator.userAgent) })
</script>

<template>
  <div class="add-repo">
    <div v-if="!isAndroid" class="custom-block warning">
      <p class="custom-block-title">Open this page on your Android phone</p>
      <p>Anikku and Aniyomi are Android apps. The buttons below only work on a phone with one of them installed. You can still copy the repository URL and add it manually.</p>
    </div>
    <div class="action-buttons">
      <a class="action-button primary" :href="addRepoLink('anikku')">Add to Anikku</a>
      <a class="action-button secondary" :href="addRepoLink('aniyomi')">Add to Aniyomi</a>
    </div>
    <span class="small-note">Tapping a button opens the app and asks you to confirm the new repository.</span>
  </div>
</template>
