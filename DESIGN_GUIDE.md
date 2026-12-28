# Portfolio design guide

The site builds to ten static HTML pages. Node.js is used only to generate the pages. The published site needs no framework, client-side JavaScript, or package installation.

## Preview and build

From the portfolio folder, run these commands with Node.js and Python 3 installed.

```sh
node scripts/build.mjs
python3 -m http.server 8000
```

Open [the local preview](http://localhost:8000/). Run the server from the portfolio folder and rebuild after changing project data or the page generator. The build regenerates the HTML files from `projects.json` and `scripts/build.mjs`, so make lasting content or markup edits there. CSS edits and asset replacements at existing paths only need a browser refresh. If a browser still shows an older stylesheet, try a hard refresh.

## Design controls

Edit [design-system.css](design-system.css). Variables in `:root` set the desktop defaults. The tablet and mobile media queries contain overrides. Set related values in those queries when a change should apply across every screen size.

| Variables | What they control |
| --- | --- |
| `--font-heading`, `--font-body` | Font family for H1 and gallery card titles, and the family for all other text. The bundled font is declared at the top of the file. Update the font-face and its weight when swapping a local font. |
| `--size-*`, `--weight-*`, `--line-*`, `--tracking-*` | Type roles, weights, line heights, and letter spacing. `--size-nav` and `--nav-weight` control navigation text. |
| `--color-*`, `--radius`, `--focus-*`, `--skip-link-padding` | Light palette, thumbnail corners, keyboard focus, and padding for the skip link. To recolor the baked-in board placeholder, replace `assets/board-placeholder.webp` as well. |
| `--nav-height`, `--nav-gap`, `--page-margin`, `--page-max-width` | Fixed header height, link spacing, and shared container sizing for the header and interior pages. |
| `--page-top-gap`, `--page-bottom-gap`, `--section-gap`, `--heading-gap`, `--paragraph-gap` | Vertical rhythm across pages. |
| `--text-max-width`, `--body-line-width`, `--title-max-width` | About text width and line length, and title wrapping on About and CV. |
| `--hero-width`, `--hero-height`, `--hero-position` | Width and height of the centered hero and its image crop focal point. Defaults are `100%`, `100svh`, and `center`. Browsers without `svh` use the `100vh` fallback in the design system. Try `65% center` in the mobile rule if a future cover needs a different crop. |
| `--gallery-width`, `--gallery-max-width` | Independent width and cap for the centered homepage gallery. The initial width keeps 4vw gutters and caps the gallery at 1200px. |
| `--gallery-columns`, `--gallery-column-gap`, `--gallery-row-gap`, `--thumbnail-ratio`, `--gallery-top-gap`, `--card-title-gap` | Gallery columns, gaps, thumbnail crop ratio, and title spacing. The gallery uses two columns on desktop and tablet, and one on mobile. |
| `--project-title-max-width`, `--project-subtitle-max-width` | Project title and subtitle width caps. Both default to the full available page width. |
| `--project-description-width`, `--project-description-max-width`, `--project-text-alignment`, `--project-credit-gap` | Project description width (100% up to 1200px), alignment for project text, and spacing between credits. The shared page container still limits the available width. |
| `--project-media-max-width`, `--project-image-gap` | Width cap for the media stack and vertical spacing between items. The stack fits inside the shared page container. In `styles.css`, automatic inline margins center the stack and each image and video. |
| `--project-image-width`, `--project-video-width`, `--video-ratio` | Independent image and video widths relative to the media stack. Images use 100% at all sizes. Video frames use 75% on desktop and tablet and 100% below 768px. Videos retain their configured aspect ratios. |
| `--project-image-radius`, `--project-image-border`, `--project-image-shadow` | Corner radius, border, and shadow for detail images. |
| `--hover-opacity`, `--transition-duration`, `--underline-offset`, `--underline-width` | Hover and underline treatment. Reduced-motion preferences disable transitions. |

[styles.css](styles.css) defines the component layout. The responsive thresholds are at 768px and 1024px in the design system. [scripts/build.mjs](scripts/build.mjs) contains the shared document and navigation, project template, homepage, About copy, and CV path. To change the hero file, update its source, dimensions, and alt text in the homepage template.

## Projects and media

Edit [projects.json](projects.json). Give each project a unique `id` and `slug`. The slug becomes a page filename, so leave existing slugs intact to preserve incoming links.

- Change `order` to reorder the homepage. Lower numbers appear first.
- Set `title`, `subtitle`, and `description`. The description is an array with one string per paragraph. It is retained in an HTML comment on each project page. Use optional `cardTitle` when the gallery uses a shorter title.
- Edit `thumbnail` to change the card image. The gallery reads its card images from `assets/thumbnails/`. The `images` array controls the detail media in order. Keep the full-resolution WebP boards in the project’s numbered subfolder under `assets/projects/` and add their paths to the array in page-number order. An empty array displays no boards. Supply `src`, `alt`, `width`, and `height` for each image. Use paths relative to the site root and the file’s actual dimensions so the browser can reserve space during loading.
- Each `videos` entry has a `type`, `src`, and `title`. Use `embed` for a provider iframe URL or `file` for a browser-playable local or remote video file. Add numerical `width` and `height` to override 16:9. Use `[]` for the neutral placeholder or `null` to omit the video area. Keep autoplay parameters out of embed URLs.
- Put collaborator credits or source publication details in the `credits` array. An empty array omits the credit text.

To add a project, duplicate a data entry, update its fields, copy its assets into the new site, and rebuild. The generator adds its gallery link and detail page. If you change a slug or remove an entry, also delete its obsolete generated HTML file before publishing.

## Interactive project banners

Edit the project's optional `banners` array in `projects.json`. Add the image under `assets/projects/` and use its site-relative path. For example, to add a tool after the first image, use this field inside the project entry.

```json
"banners": [
  {
    "image": "assets/projects/Embroidery/preview.webp",
    "alt": "Qiang embroidery pattern editor",
    "width": 1600,
    "height": 900,
    "url": "https://example.com/",
    "buttonText": "Explore the Tool",
    "afterImageIndex": 0
  }
]
```

Replace the example URL with the application's full HTTPS address. The entire banner opens it in a new tab. Use the image's pixel dimensions for the HTML width and height. Cloth Tiger retains its original 2800 × 1200 HTML attributes. CSS controls the visible crop.

The placement index is zero-based and counts only entries in `images`. Use 0 after the first image, 4 after the fifth, or -1 before all images. Banners at the same index appear in array order. Videos follow the image and banner sequence. Edit individual entries or remove the array to hide all banners. Set `hideFromGallery` to true to keep a project page available without a homepage card.

Adjust `--project-image-width`, `--project-image-gap`, `--banner-ratio`, and `--banner-button-*` in `design-system.css`. The mobile overrides apply below 768px. The `.project-banner` rules in `styles.css` control alignment, cropping, and hover behavior.

Run `node scripts/build.mjs` after data or template changes. The script reads `projects.json` and regenerates `index.html`, `about.html`, `cv.html`, and each project HTML file. It replaces manual HTML edits, so put persistent markup in `scripts/build.mjs` and project content in the data file.

## GitHub Pages

When you are ready to deploy, run `node scripts/build.mjs` and commit the generated HTML, both stylesheets, `Cover.png`, and `assets/` with the editable sources. In the destination repository’s Pages settings, select **Deploy from a branch**, then select the branch containing the built site and **/(root)**. The generated pages and media use relative paths for repository URLs and custom domains. Rebuild and commit again when project data changes.
