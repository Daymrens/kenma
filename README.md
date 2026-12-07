# Kenma — Ken Marande | Creative Portfolio

A from-scratch, static portfolio site based on the "Monochrome Studio" creative-agency design (Dribbble shot 27882739), rebuilt with your own artwork and branding. Plain HTML, CSS and JavaScript — no framework, build step, or dependencies.

**Contact:** Kenmarande24@gmail.com · 09601128317

## Two versions

| File | Description |
| --- | --- |
| `index.html` | **Full-color version (default)** — your artwork in its original colors. |
| `index-mono.html` | **Monochrome version** — portfolio images in grayscale, closest to the original Dribbble design. |

Each page has a link in the header that switches to the other version. Both share `css/style.css`, `css/color.css` (color version only), `js/main.js`, and the same image assets.

## Live site

Production deployment: **https://kenma-dev.vercel.app/**
- Vercel project: `kenma-dev` (team `daymrens-projects`)
- Monochrome alternate: https://kenma-dev.vercel.app/index-mono.html

To redeploy after changes: `vercel deploy --prod` from this folder. Large source folders (`Commiss/`, `reference/`) and env files are excluded from uploads via `.vercelignore`.

## Run it

Open either HTML file directly in a browser, or serve the folder:

```bash
npx serve .
```

Google Fonts (Anton, Space Mono, Inter) load from the network; system fallbacks are in place for offline use.

## Structure

```
index.html                  Full-color version (default)
index-mono.html             Monochrome version
css/style.css               Shared design system, layout, responsive rules, hero scroll sequence
css/color.css               Full-color overrides
js/main.js                  Nav, accordions, carousel, form, scroll reveal
assets/images/              Hero photo (kenma-hero-blend.png) + about portrait (kenma-about.png)
reference/IMG_1768.DNG      Original hero photo; kenma-hero.jpg is the cleaned crop
reference/IMG_1713.jpg      Original about-section photo; kenma-about.png is the cutout
assets/portfolio/           Web-sized copies of your portfolio pieces
Commiss/Commiss/            Original source images (left untouched)
reference/source-video.mp4  Original Dribbble preview, for reference
```

## Portfolio pieces used

Jersey mockup, Executioner logo, JPIC logo, CED TV portrait + banner, AZT Keen logo, Monster esports logo, Tessera Concept brand, anime mask poster, Ben Construction logo, INGE.PH logo, and the basketball league poster.

To change the selection, edit the `.work-grid` figures in **both** HTML files, and drop new web-sized images into `assets/portfolio/`.

## Design notes

- Palette: `#030303` black, `#FEFEFE` white, `#FB0004` red, greys `#6A6A6A / #A0A09E / #82827E`, deep red `#A20002 / #640607`.
- Display type: Anton (condensed); micro/body copy: Space Mono.
- Interactions: single-open accordions, 9-item testimonial carousel, validated contact form, sticky header, IntersectionObserver scroll reveals, responsive hamburger menu.
- Hero scroll sequence: the hero pins for ~4 viewport heights while six existing artworks crossfade frame-by-frame as you scroll (the scroll-driven effect from johnbolster.design). A thin bar tracks progress and the `01 / 06` counter follows the active frame. Reduced-motion users get a static first frame.

## Disclaimer

The layout is an independent reproduction of a third-party template design for learning purposes. The portfolio images and the Kenma / Ken Marande branding belong to you.
