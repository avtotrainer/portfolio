# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

One-page portfolio of a Georgian computer-science teacher, live at **https://din.ge** (www.din.ge → din.ge is done by GitHub Pages; the old address pf.din.ge is a Cloudflare redirect to the same path on din.ge, since 2026-12-23). It is a Jekyll 4 site, built by GitHub Actions and hosted on GitHub Pages. All content is in **Georgian**. The `README.md` is the upstream "Gradfolio" theme readme and does not describe this site.

The lessons (guides, blog, learning paths, comments) moved on 2026-12-23 to the separate site **„დინჯი ნაბიჯი" — https://step.din.ge**, repo `avtotrainer/step` (local copy at `../step`). Lesson content belongs there, not here. This repo keeps the full history from before the move.

DNS is on Cloudflare. The din.ge A records and the www CNAME must stay **DNS-only (grey cloud)**, or GitHub's HTTPS certificate renewal breaks. The MX records belong to Google Workspace mail — leave them alone.

## Build and deploy

- There is no local Ruby: the CI build is the build.
- `.github/workflows/jekyll.yml` builds every branch with `JEKYLL_ENV=production`. It deploys **only from `master`**.
- Preview a branch build:
  ```bash
  gh run download <id> -R avtotrainer/portfolio -n github-pages -D build-<id>
  ```
  Then `tar -xf artifact.tar` and serve it with `python -m http.server`.

## Structure

- **Page:** the whole site is `index.md` → `_layouts/home.html`.
  - Sections: about (`#about`), my products (`#products`, cards from `_data/products.yml`, with a CSS "browser window" preview chosen by `preview:`), what I teach (`#teach`, cards from `_data/teach.yml`), essays (`#essays`), and the contact footer.
  - Products are the author's own sites: step.din.ge („დინჯი ნაბიჯი") and inu.ge (in progress: the genealogy site of the author's family branch, named after Inu, the oldest known ancestor of that branch; self-hosted). Don't add family facts the author hasn't given.
- **Essays:** the `essays` collection (`_essays/*.md`, layout `essay`, URL `/essays/:name/`). Personal essays stay on this site; lessons go to step.din.ge.
  - The menu comes from `navigation` in `_config.yml`.
- **Links to step.din.ge:** they use `site.moved_to`.
  - The teach cards link to `step.din.ge/paths/#<id>`. Their ids must match `_data/paths.yml` in the step repo.
- **Redirects for old URLs:**
  - `_plugins/moved.rb` creates a stub page for every path in `_data/moved.yml`. The stub carries a canonical link, a meta refresh and `location.replace` to the same path on step.din.ge.
  - An entry of the form `{ from, to }` redirects to a page on this site instead, e.g. `/blog/2024/intro/` → `/essays/informatics/`.
  - `_pages/404.md` sends any other unknown path there too.
  - Do not reuse those paths for new pages here.
- **Mtavruli:** `_plugins/mtavruli.rb` turns Georgian text in `h1`–`h6` and in elements with `class="mt"` into Mtavruli.
- **Styles:** `assets/css/main.scss` started as a copy of the step site's. din.ge deliberately uses **no serif font** (`--serif` points to the sans stack) so it looks different from step.din.ge — keep it that way. Same reason for the colours: light-yellow paper background and the „ფიქალი“ (slate blue-grey `#4E5D6C`, warm `#B07A3E`) accent instead of step's teal. The only teal left is the step.din.ge logo on its product card. It still holds rules for article pages, which this site no longer uses.
- **Analytics:** Cloudflare Web Analytics token is in `cloudflare_analytics`. It is public.

## Writing conventions

- Terminology the author wants: **საქაღალდე**, **დომენი**, **იჰოსტება** (not ჰოსტინგობს).
- Don't invent biography facts (experience, schools, trainings). The author will supply them.
