# aaadr1an.github.io

Personal website, served by GitHub Pages at https://aaadr1an.github.io.

## Structure

```
index.html   terminal prompt; enter fetches resume.html and prints it below
resume.html  the resume (self-contained: inline css, google fonts only)
404.html     not-found page
```

No build step and no dependencies. Each page is a single self-contained HTML file.

`resume.html` is the only copy of the resume. `index.html` fetches it, copies its
`<style>`, and inserts its `<main class="resume">`, so keep resume styles scoped
under `.resume`. The fetch needs http, so preview with the server below rather than
opening the file directly.

Text on the resume is lowercased with CSS. Wrap anything that should keep its
capitals in `<span class="keep">…</span>`.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Publishing

Pages builds from the `main` branch automatically. Push and the site updates within a minute or two.
