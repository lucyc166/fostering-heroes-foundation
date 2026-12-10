# Fostering Heroes Foundation — website redesign

A redesign of [fosteringheroes.org](https://www.fosteringheroes.org) built as a fast, static, fully responsive site. All content and photography are the organization's own, re-laid-out in the brand pulled from their badge logo (teal sky · orange mountains · charcoal) with a design language borrowed from leading nonprofit sites (charity:water, Feeding America, Innocence Project): full-bleed photography, heavy grotesque display type, an inline donation card, and impact-stat bands.

## Pages
- `index.html` — Home
- `our-mission.html` — Our Mission (problem → solution → programs → values)
- `donate.html` — Donate (Arizona QFCO tax-credit explainer + giving card)

## Stack
Plain HTML + CSS + a little vanilla JS. No build step. Fonts via Google Fonts (Anton, Archivo, Inter).

## Run locally
Open `index.html` in a browser, or serve the folder:
```
python3 -m http.server 8080
```
then visit http://localhost:8080

## Deploy to Vercel
This is a static site — no framework config needed.
1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project → import the repo**.
3. Framework preset: **Other**. Build command: *(none)*. Output directory: `./`.
4. Deploy. (Or run `vercel` from this folder with the CLI.)

## Notes
- Donation buttons are front-end only — wire them to the real donation processor / QFCO flow before launch.
- `assets/img/` holds the organization's real photos and partner logos, renamed for clarity.
- Content source of truth: `../foster-redesign/fostering-heroes/CONTENT-CATALOG.md`.
