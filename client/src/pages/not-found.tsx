import { useEffect } from "react";
import { Link } from "wouter";
const amsLogo = "/img/AMS_LogoTransparent_White_1768045691519.webp";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page not found | Aobakwe Makes Stuff";
  }, []);

  return (
    <main className="min-h-screen bg-[#1a1a1a] text-white selection:bg-[#66ff00]/30 font-display flex flex-col items-center justify-center px-6 py-12 text-center">
      <Link href="/">
        <img src={amsLogo} alt="Aobakwe Makes Stuff, home" className="h-28 md:h-40 mx-auto object-contain" />
      </Link>
      <h1 className="mt-6 text-2xl md:text-4xl font-bold leading-snug [text-wrap:balance]">
        Aobakwe <span className="bg-[#3d8c00] px-2 whitespace-nowrap">hasn't made</span> this page.
      </h1>
      <p className="mt-4 max-w-sm text-base font-light leading-relaxed text-white/80 [text-wrap:balance]">
        The address may have a typo, or the page is no longer here.
      </p>
      <Link
        href="/"
        className="mt-10 inline-block py-4 px-10 border-2 border-white/40 rounded-full hover:bg-white hover:text-black transition-all duration-300 text-xs tracking-widest uppercase font-medium"
      >
        Back to Home
      </Link>
    </main>
  );
}
