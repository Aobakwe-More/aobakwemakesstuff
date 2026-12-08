# Aobakwe Makes Stuff

Portfolio site for Aobakwe More, live at [www.aobakwemakesstuff.com](https://www.aobakwemakesstuff.com). Graphics, branding and video work, built with React, Vite and Tailwind and hosted on GitHub Pages.

## Publishing changes

Push to `main` and the site updates itself. The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages, usually within two minutes. You can follow it in the repo's **Actions** tab.

```bash
git add .
git commit -m "describe your change"
git push origin main
```

There's no separate deploy command any more.

## Running locally

1. Install [Node.js](https://nodejs.org/) 20 or newer
2. `npm install`
3. `npm run dev`, then open http://localhost:5000

To check the production build the way GitHub Pages will serve it, run `npm run build` and then `npx serve dist`.

## Making common updates

### Project images and descriptions
Edit `client/src/data/projects.json`. Each project has a `title`, `description`, `thumbnailUrl` (the card image) and `gallery` (images in the pop-up slideshow).

### Adding images
Images the site shows live in `client/public/img/` and are referenced as `/img/your-file.webp`. Resize and convert them before adding them, since big images make the site slow on mobile data. Something around 1600px wide in WebP is plenty:

```bash
magick your-image.png -resize "1600x>" -quality 80 client/public/img/your-image.webp
```

Original full-size files are kept in `client/source-assets/`. That folder isn't published, so it's a safe place for print-quality files.

### Videos
Short videos shown on the site are in `client/public/video/`. The small looping header videos on the Graphics and Video Edits pages are imported from `client/source-assets/` at the top of `Graphics.tsx` and `VideoEdits.tsx`.

### Page titles and link previews
Titles and descriptions for each page (what shows in the browser tab, Google results and WhatsApp/LinkedIn previews) are in `client/src/lib/pages.ts`. The share image is `client/public/og-image.jpg` (1200 × 630).

### Page text and layout
- Home: `client/src/components/Hero.tsx`
- Graphics: `client/src/pages/Graphics.tsx`
- Video Edits: `client/src/pages/VideoEdits.tsx`
- Navigation: `client/src/components/Navigation.tsx`
- Footer (email, LinkedIn, location): `client/src/components/Footer.tsx`

### Adding a new page
Add the route in `client/src/App.tsx` and an entry in `client/src/lib/pages.ts`. The build writes a matching `.html` file for each entry in `pages.ts`, which is what lets GitHub Pages serve the URL directly.

## Project structure

```text
├── .github/workflows/      # Auto-deploy to GitHub Pages
├── client/
│   ├── public/             # Published as-is: img/, video/, CNAME, favicon, share image
│   ├── source-assets/      # Original full-size files (not published)
│   └── src/
│       ├── components/
│       ├── data/projects.json
│       ├── lib/pages.ts    # Page titles and descriptions
│       ├── pages/
│       └── App.tsx         # Routes
├── script/build.ts         # Production build for GitHub Pages
└── server/                 # Local dev server only
```
