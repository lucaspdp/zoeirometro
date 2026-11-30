<div align="center">

[Português](README.md) · **English** · [Español](README.es.md)

# Zoeirômetro

**The notary office that certifies your GitHub.**

A profile analyzer with a sense of humor: it scores you, roasts what it finds and still tells you what to fix.

![HTML, CSS and JS](https://img.shields.io/badge/HTML%20%C2%B7%20CSS%20%C2%B7%20JS-no%20build-1d5a4c?style=flat-square)
![Languages](https://img.shields.io/badge/languages-pt%20%7C%20en%20%7C%20es-c9a544?style=flat-square)
![GitHub Pages](https://img.shields.io/badge/runs%20on-GitHub%20Pages-b81f47?style=flat-square)
[![Stars](https://img.shields.io/github/stars/lucaspdp/zoeirometro?style=flat-square&color=c9a544)](https://github.com/lucaspdp/zoeirometro/stargazers)

**[Open Zoeirômetro](https://lucaspdp.github.io/zoeirometro/en/)**

<img src="docs/en/inicio.png" alt="Zoeirômetro home screen" width="820">

</div>

"Zoeira" is Brazilian Portuguese for good-natured teasing. Zoeirômetro is the device that measures how much of it your profile deserves.

## What it does

You type a GitHub username and get a report: a score from 0 to 100, a title, a stamp and a snarky line for each of the eight exams. Below that comes the list of what to do to improve, sorted by how much each item is worth.

<div align="center">
<img src="docs/en/laudo.png" alt="Sample report" width="640">
</div>

Nothing in the result is random. The lines are picked from the username and from each exam's bracket, so the same profile with the same data always produces the same report. The whole calculation is visible in the "How the score was calculated" section.

## The eight exams

| Exam | Weight | What it looks at |
| --- | :---: | --- |
| Storefront | 15 | Name, bio, location, website, contact and profile README |
| Polish | 15 | Description, license, topics and website on repositories |
| Pulse | 15 | How recent the last push was and how many projects moved in the year |
| Fame | 15 | Stars and followers, on a logarithmic scale |
| Housekeeping | 10 | Repositories idle for over 2 years and never archived |
| Authorship | 10 | Your own projects versus forks |
| Range | 10 | Number of different languages |
| Traction | 10 | Star h-index and forks received |

## README widgets

After the report you can download three images (SVG or PNG) and copy the ready-made Markdown.

<div align="center">

<img src="docs/en/carteirinha.svg" alt="ID card widget" width="520">

<img src="docs/en/radar.svg" alt="Radar widget" width="380">

<img src="docs/en/selo.svg" alt="Seal widget" width="340">

</div>

The images above come from a made-up profile.

### Widgets that stay up to date

Files downloaded from the site are static. So you don't have to regenerate them by hand, the project ships a GitHub Action that rebuilds the three widgets and only commits when something changed.

In your profile repository (the one named after your username), create `.github/workflows/zoeirometro.yml`:

```yaml
name: Zoeirômetro

on:
  schedule:
    - cron: '0 6 * * 1' # every Monday, 06:00 UTC
  workflow_dispatch:

permissions:
  contents: write

jobs:
  widgets:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: lucaspdp/zoeirometro@main
        with:
          lang: en
```

Then reference the files in your profile README:

```markdown
[![My Zoeirômetro report](./zoeirometro-carteirinha.svg)](https://lucaspdp.github.io/zoeirometro/?u=YOUR-USERNAME)
```

| Option | Default | What it does |
| --- | --- | --- |
| `username` | repository owner | User to analyze |
| `lang` | `pt` | Widget language: `pt`, `en` or `es` |
| `output-dir` | `.` | Folder where the SVGs are written |
| `commit` | `true` | Commits and pushes when a widget changes |
| `commit-message` | `Atualiza widgets do Zoeirômetro` | Commit message |

The generated files are `zoeirometro-carteirinha.svg` (ID card), `zoeirometro-radar.svg` and `zoeirometro-selo.svg` (seal). You can run the same generator on your machine:

```
node scripts/gerar-widgets.js your-username en output-folder
```

## Languages

Portuguese, English and Spanish, each with its own page: `/pt/`, `/en/` and `/es/`. The site root only detects the browser language and redirects; if you switch with the selector in the corner of the page, the choice is remembered on your next visit.

```
/?u=username          opens in the visitor's language
/en/?u=username       opens straight in English
```

The score is the same in all three; only the text changes.

## SEO

Each language page ships with its own title and description, `canonical`, `hreflang` pointing to the other two, Open Graph, Twitter Card and structured data. There is also a `sitemap.xml`.

The addresses in the tags point to `lucaspdp.github.io/zoeirometro`. If the site moves, replace that string in the `.html` files and in `sitemap.xml`.

## Running it

No dependencies and no build. Open `index.html` straight in the browser or start any static server:

```
python3 -m http.server 8000
```

To publish, turn on GitHub Pages for the repository (Settings, Pages, `main` branch, root folder).

## Under the hood

Code, comments and file names are in Portuguese.

```
index.html        detects the language and redirects
pt/ en/ es/       one page per language
css/style.css
js/engine.js      metrics, weights and recommendations
js/i18n/          text and jokes for each language
js/widgets.js     rosette and SVG widgets
js/app.js         GitHub API, screen and downloads
scripts/          widget generator that runs outside the browser
action.yml        the GitHub Action
img/              social sharing images
sitemap.xml
```

To add a language, copy one of the page folders and the matching file in `js/i18n/`, translate both, and add the new code to the list in the root `index.html`, to the selector links and to `sitemap.xml`.

## Limits

- Everything runs in the visitor's browser, using public data only. Nothing is sent to a server of ours.
- Without a token, the GitHub API allows 60 requests per hour per IP. Each analysis uses 2 to 6 and is cached for 15 minutes.
- Profiles with more than 500 repositories are analyzed by their first 500.
- The report counter uses a free third-party service (Abacus). It only gets a +1 per analysis, never the username. If the service goes down, the counter disappears and everything else keeps working.

## Author

Made by [@lucaspdp](https://github.com/lucaspdp). If the report made you laugh, leave a [star](https://github.com/lucaspdp/zoeirometro). Found a problem or have a better joke? Open an [issue](https://github.com/lucaspdp/zoeirometro/issues).
