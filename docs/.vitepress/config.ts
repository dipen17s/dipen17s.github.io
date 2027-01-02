import { defineConfig } from 'vitepress'
import { REPOS } from './constants.ts'

const sidebar = [
  {
    text: 'Start here',
    items: [
      { text: 'Getting Started', link: '/guide/getting-started' },
      { text: 'Anime Extensions', link: '/extensions/' },
      { text: 'Manga Extensions', link: '/manga/' },
    ],
  },
  {
    text: 'Installation Guide',
    items: [
      { text: 'Supported Applications', link: '/guide/supported-apps' },
      { text: 'Adding the Repository', link: '/guide/adding-the-repo' },
      { text: 'Installing Extensions', link: '/guide/installing-extensions' },
    ],
  },
  {
    text: 'Help',
    items: [
      { text: 'Troubleshooting', link: '/guide/troubleshooting' },
      { text: 'Frequently Asked Questions', link: '/faq' },
      { text: 'About', link: '/about' },
    ],
  },
]

export default defineConfig({
  lang: 'en-US',
  title: "Dion's Extensions",
  description: 'Personal anime and manga extension repositories for Anikku, Aniyomi and Mihon.',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/logo.png' }],
    ['meta', { name: 'theme-color', content: '#5f67ee' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: "Dion's Extensions" }],
    ['meta', { property: 'og:description', content: 'Personal anime and manga extension repositories for Anikku, Aniyomi and Mihon.' }],
    ['meta', { property: 'og:image', content: 'https://dipen17s.github.io/logo.png' }],
  ],
  sitemap: { hostname: 'https://dipen17s.github.io' },
  themeConfig: {
    logo: '/logo.png',
    siteTitle: "Dion's Extensions",
    nav: [
      { text: 'Guide', link: '/guide/getting-started', activeMatch: '/guide/' },
      {
        text: 'Extensions',
        activeMatch: '/(extensions|manga)/',
        items: [
          { text: 'Anime Extensions', link: '/extensions/' },
          { text: 'Manga Extensions', link: '/manga/' },
        ],
      },
    ],
    sidebar: {
      '/guide/': sidebar,
      '/extensions/': sidebar,
      '/manga/': sidebar,
      '/faq': sidebar,
      '/about': sidebar,
    },
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'github', link: REPOS.anime.githubUrl, ariaLabel: 'Anime repository on GitHub' },
    ],
    outline: { level: [2, 3], label: 'On this page' },
    editLink: {
      pattern: 'https://github.com/dipen17s/dipen17s.github.io/edit/source/docs/:path',
      text: 'Edit this page on GitHub',
    },
    lastUpdated: { text: 'Last updated', formatOptions: { dateStyle: 'medium' } },
    footer: {
      message: 'Not affiliated with Aniyomi, Anikku, Mihon, Yūzōnō, Keiyoushi or any content provider.',
      copyright: 'Anime built on Yūzōnō anime-extensions. Manga built on Keiyoushi extensions-source.',
    },
  },
})
