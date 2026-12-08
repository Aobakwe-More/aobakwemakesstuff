// Page titles and descriptions. Also used at build time to write
// graphics.html and video.html so GitHub Pages serves those routes with a 200.
export const SITE_URL = "https://www.aobakwemakesstuff.com";

export const PAGE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Aobakwe Makes Stuff | Portfolio of Aobakwe More",
    description:
      "Graphic design, branding and video editing by Aobakwe More (ABK), a designer and software developer based in Johannesburg, South Africa.",
  },
  "/graphics": {
    title: "Graphics | Aobakwe Makes Stuff",
    description:
      "Logos, brand identities, publication design and church media by Aobakwe More, including work for Nelson Jantjie Ultrasound, WeThinkCode_ and Grace Empowered Church.",
  },
  "/video": {
    title: "Video Edits | Aobakwe Makes Stuff",
    description: "Video edits by Aobakwe More, from YouTube content and Instagram reels to short product videos.",
  },
};
