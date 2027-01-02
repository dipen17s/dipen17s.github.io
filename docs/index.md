---
layout: home
title: "Dion's Extensions"
titleTemplate: false
description: Personal anime and manga extension repositories for Anikku, Aniyomi and Mihon.

hero:
  name: "Dion's Extensions"
  tagline: Anime extensions for Anikku and Aniyomi, and manga extensions for Mihon. Full ASS subtitles, sub and dub, dramas, movies and manhwa.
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
    - theme: alt
      text: Browse Manga Extensions
      link: /manga/

features:
  - title: Anime Extensions
    details: Every extension in the repository, with its version, content rating, source code and APK.
    icon: <svg height="24" width="24" viewBox="0 0 24 24" fill="var(--vp-c-brand-1)" xmlns="http://www.w3.org/2000/svg"><path d="M21 3H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5v2h8v-2h5a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2m0 14H3V5h18zm-5-6-7 4V7z"/></svg>
    link: /extensions/
    linkText: Find anime extensions
  - title: Manga Extensions
    details: Manhwa and comic sources for Mihon, from the same signed repository owner.
    icon: <svg height="24" width="24" viewBox="0 0 24 24" fill="var(--vp-c-indigo-1)" xmlns="http://www.w3.org/2000/svg"><path d="M21 5c-1.1-.35-2.3-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1m0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5z"/></svg>
    link: /manga/
    linkText: Find manga extensions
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

## Anime repository

For **Anikku** and **Aniyomi**.

<AddRepo kind="anime" />

Or add it manually in **Settings → Browse → Extension repos → Add** with this URL:

<RepoUrl kind="anime" />

<RepoInfo kind="anime" />

## Manga repository

For **Mihon**.

<AddRepo kind="manga" />

Or add it manually in **More → Settings → Browse → Extension repos → Add** with this URL:

<RepoUrl kind="manga" />

Using an older Tachiyomi fork that doesn't accept this URL? Use the legacy index instead:

<RepoUrl kind="manga" legacy />

<RepoInfo kind="manga" />

## Supported applications

| App | Repository | Status |
| --- | --- | --- |
| **Anikku** | Anime | Recommended, used for testing |
| **Aniyomi** | Anime | Supported (0.15.2 or newer) |
| **Mihon** | Manga | Recommended, used for testing |

::: warning Extensions show as obsolete or the list is empty
Your app is too old for these extensions. Update the app to the latest version, then pull down on the Extensions tab to refresh.
:::

</div>
