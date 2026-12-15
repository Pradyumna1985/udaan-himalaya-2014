# Udaan · Himachal Pradesh · November 2014

A static photo and story journal built with React 18, TypeScript, Vite, Tailwind CSS, and shadcn-style Radix UI components. It uses `HashRouter`, so the three pages work on GitHub Pages without server rewrites.

Use Node.js 22.18 or newer for Vite's native TypeScript config loader.

## Run it locally

```bash
npm install
npm run dev
```

Vite prints the local address after the dev server starts.

## Build and preview

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Push this project to the repository's `main` branch.
2. In the repository, open **Settings → Pages** and set the build source to **GitHub Actions**.
3. The included workflow installs the dependencies, builds the site with the repository name as its Vite base path, and deploys the `dist` folder. It runs on each push to `main` or from **Actions → Deploy to GitHub Pages → Run workflow**.

After setting the repository's remote, the deploy push is:

```bash
git add .
git commit -m "Build Udaan travel journal"
git push origin main
```

To build locally for a repository named `your-repository`, set the base path before building:

```bash
# macOS / Linux
VITE_BASE_PATH=/your-repository/ npm run build

# Windows PowerShell
$env:VITE_BASE_PATH = "/your-repository/"; npm run build
```

For a custom domain or a site hosted at the root of a domain, use `/` as `VITE_BASE_PATH`.

## Add the group's photographs

1. Copy the photographs into `public/photos/`.
2. Use the suggested filename shown on each empty frame, for example `01-kalka-mail.jpg` or `05-chitkul-lunch.jpg`.
3. Replace, reorder, or add entries in `src/data/photos.ts`. Keep each file name, chapter number, caption, and descriptive alt text together in that file.
4. For each photo, set its real pixel `width` and `height` in the data entry. This reserves the right space while the image loads.

Recommended image size: **2000 px on the long edge**, saved as WebP or JPEG, ideally **under 400 KB each**. The supplied catalog contains three suggested photo slots per chapter. Until a matching file is present, the site shows a tinted frame with its caption and `Add photo: <filename>` instead of a broken image.

The home hero uses `04-sangla-snow-mountain.jpg` when it exists; otherwise, it falls back to the layered SVG ridgeline. No stock photos are bundled, so every displayed image can be replaced by the group's originals.

## Project map

```text
.
├── .github/workflows/deploy.yml
├── public/photos/
├── src/
│   ├── components/
│   │   ├── ui/                    # Button, Dialog, Tabs, ToggleGroup, Tooltip
│   │   ├── ChapterSection.tsx
│   │   ├── ElevationProfile.tsx
│   │   ├── Hero.tsx
│   │   ├── Lightbox.tsx
│   │   ├── MasonryGrid.tsx
│   │   ├── NameTags.tsx
│   │   ├── PageChrome.tsx
│   │   ├── PhotoSurface.tsx
│   │   ├── RouteBar.tsx
│   │   └── ThemeToggle.tsx
│   ├── data/                      # site, story, and photo catalog
│   ├── lib/
│   ├── pages/                     # landing, story, gallery (lazy loaded)
│   ├── styles/globals.css
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── tailwind.config.ts
└── vite.config.ts
```

The seven members and `SONG_NAME` live in `src/data/site.ts`. The complete chapter text, meal notes, song passage, and closing line live in `src/data/story.ts`. Set `SONG_NAME` in `src/data/site.ts` when you are ready to name the song; the page currently shows **add the song's name**.
