---
layout: home
title: "Dion's Extensions"
titleTemplate: false
description: Personal anime extension repository for Anikku and Aniyomi.

hero:
  name: "Dion's Extensions"
  tagline: Anime extensions for Anikku and Aniyomi, with full ASS subtitles, sub and dub, plus dramas and movies.
  image:
    src: /logo.png
    alt: Dion's Extensions logo
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: Browse Anime Extensions
      link: /extensions/

features:
  - title: Anime Extensions
    details: Every extension in the repository, with its version, content rating, source code and APK.
    icon: <svg height="24" width="24" viewBox="0 0 24 24" fill="var(--vp-c-brand-1)" xmlns="http://www.w3.org/2000/svg"><path d="M21 3H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5v2h8v-2h5a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2m0 14H3V5h18zm-5-6-7 4V7z"/></svg>
    link: /extensions/
    linkText: Find extensions
  - title: Installation Guide
    details: Add the repository in one tap, or paste its URL, then install the extensions you want.
    icon: <svg height="24" width="24" viewBox="0 0 24 24" fill="var(--vp-c-green-2)" xmlns="http://www.w3.org/2000/svg"><path d="M5 20h14v-2H5zm7-3 6-6-1.4-1.4-3.6 3.6V4h-2v9.2L7.4 9.6 6 11z"/></svg>
    link: /guide/adding-the-repo
    linkText: Add the repository
  - title: Troubleshooting
    details: Video won't play, Cloudflare checks, missing subtitles or update errors? Start here.
    icon: <svg height="24" width="24" viewBox="0 -960 960 960" fill="var(--vp-c-yellow-2)" xmlns="http://www.w3.org/2000/svg"><path d="M109-120q-11 0-20-5.5T75-140q-5-9-5.5-19.5T75-180l370-640q6-10 15.5-15t19.5-5q10 0 19.5 5t15.5 15l370 640q6 10 5.5 20.5T885-140q-5 9-14 14.5t-20 5.5H109Zm69-80h604L480-720 178-200Zm302-40q17 0 28.5-11.5T520-280q0-17-11.5-28.5T480-320q-17 0-28.5 11.5T440-280q0 17 11.5 28.5T480-240Zm0-120q17 0 28.5-11.5T520-400v-120q0-17-11.5-28.5T480-560q-17 0-28.5 11.5T440-520v120q0 17 11.5 28.5T480-360Z"/></svg>
    link: /guide/troubleshooting
    linkText: Get help
---

<div class="home-content">

## Install

<AddRepo />

Or add it manually in **Settings → Browse → Extension repos → Add** with this URL:

<RepoUrl />

## Supported applications

| App | Status |
| --- | --- |
| **Anikku** | Recommended, used for testing |
| **Aniyomi** | Supported (0.15.2 or newer) |

## Repository

<RepoInfo />

::: warning Extensions show as obsolete or the list is empty
Your app is too old for these extensions. Update Anikku or Aniyomi to the latest version, then pull down on the Extensions tab to refresh.
:::

</div>
