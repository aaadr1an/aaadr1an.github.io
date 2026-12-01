# aaadr1an.github.io

Personal website, served by GitHub Pages at https://aaadr1an.github.io.

## Structure

```
index.html        Home
about.html        About / bio
projects.html     Project cards
blog.html         Post list (placeholder links)
contact.html      Contact details
404.html          Not-found page
assets/style.css  All styles (CSS variables, light/dark)
assets/main.js    Theme toggle + footer year
```

No build step and no dependencies. Edit the HTML directly.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Publishing

Pages builds from the `main` branch automatically. Push and the site updates within a minute or two.

## TODO

- Replace every `Your Name` / placeholder string
- Fill in bio, experience, projects, and contact links
- Add a favicon and social preview image
- Decide whether to add a real blog (see the note below)

Adding a blog: for a few posts, add more HTML pages. For frequent writing, consider Jekyll, Hugo, or Astro, which GitHub Pages can build for you.
