# maya-degafe.github.io

My personal site: **[maya-degafe.github.io](https://maya-degafe.github.io)**

A board of my work, projects, teaching, and life outside of code, sorted into four groups you can filter.

## Built with

Plain HTML, CSS, and JavaScript, with no framework and no build step. Hosted on GitHub Pages.

- Masonry-style board laid out with a small JavaScript script that places tiles row by row
- Group filters that animate tiles into place (FLIP technique)
- Self-hosted Figtree font
- Responsive down to phone size, and respects reduced-motion settings

## Structure

    index.html    page content
    style.css     styles
    script.js     board layout and filters
    fonts/        Figtree font files
    images/       photos

## Run locally

    python -m http.server 8000

Then open http://localhost:8000.