# Udaan · Himachal 2014

> Seven friends. One November. A journey into the Himalayas.

A nostalgic, mobile-friendly travel journal following seven friends from Howrah through Kalka, Shimla, and the mountains of Himachal Pradesh in November 2014.

[**Visit the live journal →**](https://pradyumna1985.github.io/udaan-himalaya-2014/)

![The Udaan group in the Himalayas near Sangla](public/photos/04-sangla-snow-mountain.jpg)

## Explore the journey

- **Nine story chapters** with photographs, captions, and memories from the road.
- **Interactive elevation profile** with tappable stops from Kalka to Chitkul and back.
- **Chapter-filtered photo gallery** with an enlarged viewer and touch-friendly navigation.
- **Responsive layouts** for desktop, tablet, and mobile screens.
- **Light and dark themes**, with motion settings that respect reduced-motion preferences.
- **A song from the journey:** “Gaadi Bula Rahein Hain” by Kishore Kumar.

## Built with

React 18 · TypeScript · Vite · Tailwind CSS · Radix UI · Framer Motion

## Run locally

Use Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

Vite prints the local address to open in your browser. In Windows PowerShell, if the `npm` command is blocked by script policy, use:

```powershell
npm.cmd install
npm.cmd run dev
```

## Build and preview

```bash
npm run build
npm run preview
```

## Update the story and photos

- Edit the group names and song title in [`src/data/site.ts`](src/data/site.ts).
- Edit the chapter text, food notes, song passage, and closing line in [`src/data/story.ts`](src/data/story.ts).
- Update photo filenames, captions, descriptions, chapter assignments, and dimensions in [`src/data/photos.ts`](src/data/photos.ts).
- Place the matching web-ready `.jpg` files in [`public/photos/`](public/photos/). Keep each filename in `photos.ts` matched exactly to its file. The current photo set is sized for web display and has a visible watermark.

When adding or replacing a photo, keep its actual pixel width and height in `photos.ts`, and write descriptive alt text for accessibility.

## Publish with GitHub Pages

The included GitHub Actions workflow builds and deploys the site whenever changes are pushed to `main`. For the first deployment, set the repository’s Pages source to **GitHub Actions** under **Settings → Pages**.
