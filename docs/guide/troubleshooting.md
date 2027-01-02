---
title: Troubleshooting
description: Fixes for the most common problems.
---

# Troubleshooting

## The extension list is empty or shows "obsolete"

Update Anikku, Aniyomi or Mihon to the latest version. Then go to **Browse → Extensions** and pull down to refresh.

## "Open in WebView" or a Cloudflare error

Some sites check for a real browser first.

1. Open the title or the source, then tap the **globe icon** to open it in WebView.
2. Wait until the site's page loads fully.
3. Go back and try again.

## Manga pages don't load

- Open the series in WebView once, then go back and retry.
- Pull down on the chapter list to refresh it. Old chapter links can expire.

## Video won't play or says "loading failed"

- Open the **video list** in the player and pick another server or quality.
- In the extension's settings, switch **Playback mode** between proxy and direct.
- Check **Preferred version** (Sub, Dub or Hard Sub) in the extension's settings.

## Subtitles are missing or look plain

- Pick a track from the player's **subtitle menu**.
- ASS subtitles keep their fonts and positions only when the player's subtitle style override is off, under **Settings → Player → Subtitles**.

## "App not installed" when updating

The installed copy was signed with a different key, usually an older test build.

1. Uninstall that extension.
2. Install it again from **Browse → Extensions**.

Your library stays. That extension's settings reset.

## HTTP errors

| Error | What it means | What to do |
| --- | --- | --- |
| **403** | The site blocked the request | Open the source in WebView once, then retry |
| **404** | The episode or title moved | Refresh the episode list by pulling down |
| **429** | Too many requests | Wait a minute and try again |
| **5xx** | The site is down | Try later or use another server |
