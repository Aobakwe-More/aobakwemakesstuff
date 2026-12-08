import { build as viteBuild } from "vite";
import { rm, readFile, writeFile } from "fs/promises";
import { PAGE_META, SITE_URL } from "../client/src/lib/pages";

// Builds the static site for GitHub Pages.
// GitHub Pages has no single-page-app fallback, so each route gets its own
// HTML file (graphics.html is served at /graphics) with the right title and
// share preview. 404.html covers anything else.
async function buildAll() {
  await rm("dist", { recursive: true, force: true });
  await viteBuild();

  const template = await readFile("dist/index.html", "utf-8");
  const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

  for (const [route, meta] of Object.entries(PAGE_META)) {
    const url = SITE_URL + (route === "/" ? "/" : route);
    const html = template
      .replace(/<title>.*?<\/title>/, `<title>${esc(meta.title)}</title>`)
      .replace(/(name="description" content=")[^"]*/, `$1${esc(meta.description)}`)
      .replace(/(property="og:title" content=")[^"]*/, `$1${esc(meta.title)}`)
      .replace(/(name="twitter:title" content=")[^"]*/, `$1${esc(meta.title)}`)
      .replace(/(property="og:description" content=")[^"]*/, `$1${esc(meta.description)}`)
      .replace(/(name="twitter:description" content=")[^"]*/, `$1${esc(meta.description)}`)
      .replace(/(property="og:url" content=")[^"]*/, `$1${url}`)
      .replace(/(rel="canonical" href=")[^"]*/, `$1${url}`);
    const file = route === "/" ? "dist/index.html" : `dist${route}.html`;
    await writeFile(file, html);
    console.log(`wrote ${file}`);
  }
  await writeFile("dist/404.html", template);
  await writeFile("dist/.nojekyll", "");
}

buildAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
