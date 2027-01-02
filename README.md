# Dion's Extensions website

Source for <https://dipen17s.github.io>, the website of the
[Dion-anime-repo](https://github.com/dipen17s/Dion-anime-repo) extension repository
for Anikku and Aniyomi. Built with [VitePress](https://vitepress.dev), following the
layout of the [Yūzōnō website](https://github.com/yuzono/yuzono.github.io).

## Branches

- `source`: this code.
- `main`: the built static site that GitHub Pages serves. Don't edit it by hand.

## Develop

Requires Node 20.19+ or 22.12+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # output in docs/.vitepress/dist
npm run preview   # serve the build
```

## Deploy

Every push to `source` runs `.github/workflows/deploy.yml`, which builds the site and
force-pushes the output (with `.nojekyll`) to `main`. GitHub Pages serves `main` from
the root, so no Pages settings need to change. Because this is a user site
(`<user>.github.io`), the base path is `/`. `cleanUrls` is on and GitHub Pages resolves
`/guide/troubleshooting` to `guide/troubleshooting.html`, so direct links work.

## Extension data

Nothing about the extensions is hardcoded. The directory page fetches, in the browser:

- `index.min.json` from the `repo` branch: names, packages, versions, language, 18+ flag and APK file names.
- `icon/<package>.png`: the icons.
- `extensions-meta.json`: optional descriptions, written by the repo's publish script.
- `repo.json`: repository name and signing key fingerprint.

The index is cached in `sessionStorage` for 10 minutes. Repository URLs live in
`docs/.vitepress/constants.ts`.

## Layout

```
docs/
  index.md                    home page
  extensions/index.md         extension directory
  guide/                      getting started, supported apps, adding the repo,
                              installing extensions, troubleshooting
  faq.md, about.md
  .vitepress/config.ts        nav, sidebar, search, SEO
  .vitepress/theme/           theme colors and components
    components/ExtensionDirectory.vue   search, language, content and sort filters
    components/AddRepo.vue              Add to Anikku / Aniyomi buttons
    components/RepoUrl.vue              repository URL with copy button
    components/RepoInfo.vue             live repository details
```
