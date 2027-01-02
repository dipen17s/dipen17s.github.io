import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './custom.css'
import AddRepo from './components/AddRepo.vue'
import RepoUrl from './components/RepoUrl.vue'
import ExtensionDirectory from './components/ExtensionDirectory.vue'
import RepoInfo from './components/RepoInfo.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('AddRepo', AddRepo)
    app.component('RepoUrl', RepoUrl)
    app.component('ExtensionDirectory', ExtensionDirectory)
    app.component('RepoInfo', RepoInfo)
  },
} satisfies Theme
