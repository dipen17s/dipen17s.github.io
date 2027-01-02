---
title: Adding the Repository
description: Add the anime repository to Anikku or Aniyomi, and the manga repository to Mihon.
---

# Adding the Repository

There are two repositories: **anime** for Anikku and Aniyomi, and **manga** for Mihon. Add the one for the app you use, or both.

## Anime (Anikku, Aniyomi)

### One-tap install

Open this page on your Android phone and tap the button for your app:

<AddRepo kind="anime" />

The app opens and asks you to confirm. Tap **Add**.

### Add it manually

1. Copy the repository URL:

<RepoUrl kind="anime" />

2. Open the app and go to **Settings → Browse → Extension repos**.
3. Tap **Add**, paste the URL and confirm.

## Manga (Mihon)

### One-tap install

<AddRepo kind="manga" />

Mihon opens and asks you to confirm. Tap **Add**.

### Add it manually

1. Copy the repository URL:

<RepoUrl kind="manga" />

2. In Mihon, go to **More → Settings → Browse → Extension repos**.
3. Tap **Add**, paste the URL and confirm.

::: details Older Tachiyomi forks
Forks that don't read the newer `index.pb` format can use the legacy index:

<RepoUrl kind="manga" legacy />
:::

## Check it worked

Go to **Browse → Extensions** and pull down to refresh. The extensions from the repository appear in the list, grouped by language.
