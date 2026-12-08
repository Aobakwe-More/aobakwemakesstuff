import { useEffect, useRef, useState } from "react";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { BeforeAfter } from "@/components/BeforeAfter";
import { useProjects } from "@/hooks/use-projects";
import { Loader2, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import graphicsVideo from "@assets/website_makes_graphics_1768047856231.mp4";

const SECTIONS = [
  { label: "Logos", id: "logos-and-brands" },
  { label: "WeThinkCode_", id: "wethinkcode" },
  { label: "Logo Redraws", id: "logo-redraws" },
  { label: "Church", id: "church" },
];

const DISPLAY_ADS = [
  "/img/Google_Display_Ads_Mockup_page-0001_1768299035157.webp",
  "/img/Google_Display_Ads_Mockup_page-0002_1768299035159.webp",
  "/img/Google_Display_Ads_Mockup_page-0003_1768299035160.webp",
  "/img/Google_Display_Ads_Mockup_page-0004_1768299035161.webp",
  "/img/Google_Display_Ads_Mockup_page-0005_1768299035162.webp",
  "/img/Google_Display_Ads_Mockup_page-0006_1768299035163.webp",
];

const LENYORA = [
  "/img/JPG_official_logo_1768299944820.webp",
  "/img/JPG_logo_white_background_1768299944819.webp",
  "/img/JPG_black_logo_1768299944818.webp",
  "/img/JPG_white_logo_1768299944821.webp",
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-left space-y-4">
      <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase font-display">{children}</h2>
      <div className="w-24 h-1 bg-[#4db300]" />
    </div>
  );
}

function SubTitle({ title, note }: { title: string; note?: string }) {
  return (
    <div className="space-y-1">
      <h3 className="text-xs md:text-sm tracking-[0.2em] uppercase text-[#66ff00] font-medium">{title}</h3>
      {note && <p className="text-sm text-white/50 max-w-2xl">{note}</p>}
    </div>
  );
}

function Frame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`rounded-lg overflow-hidden border border-white/5 bg-white/5 ${className}`}>
      <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover block" />
    </div>
  );
}

function Carousel({ id, images, alt }: { id: string; images: string[]; alt: string }) {
  const scroll = (dir: number) => {
    const el = document.getElementById(id);
    if (el) el.scrollBy({ left: dir * el.offsetWidth * 0.6, behavior: "smooth" });
  };
  return (
    <div className="relative">
      <div id={id} className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth">
        {images.map((img, idx) => (
          <div key={idx} className="min-w-[88%] md:min-w-[48%] snap-start rounded-lg overflow-hidden border border-white/5">
            <img src={img} alt={`${alt} ${idx + 1}`} loading="lazy" className="w-full h-full object-contain block" />
          </div>
        ))}
      </div>
      <button
        onClick={() => scroll(-1)}
        className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 backdrop-blur-md border border-white/10 items-center justify-center text-white hover:bg-[#4db300] hover:text-black transition-all z-20"
        aria-label={`Previous ${alt}`}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={() => scroll(1)}
        className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 backdrop-blur-md border border-white/10 items-center justify-center text-white hover:bg-[#4db300] hover:text-black transition-all z-20"
        aria-label={`Next ${alt}`}
      >
        <ChevronRight className="w-6 h-6" />
      </button>
      <p className="md:hidden mt-2 text-[11px] tracking-widest uppercase text-white/40">Swipe for more</p>
    </div>
  );
}

function SectionBar() {
  const [active, setActive] = useState(SECTIONS[0].id);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      let current = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keep the active pill visible on narrow screens.
  useEffect(() => {
    const btn = barRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    btn?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  return (
    <div className="sticky top-20 z-40 bg-[#1a1a1a]/90 backdrop-blur-md border-b border-white/5">
      <div ref={barRef} className="max-w-7xl mx-auto px-6 py-3 flex gap-2 overflow-x-auto no-scrollbar md:justify-center">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            data-id={s.id}
            onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" })}
            className={`shrink-0 px-5 py-2 rounded-full border text-[10px] tracking-widest uppercase font-medium transition-all duration-300 ${
              active === s.id
                ? "bg-[#4db300] border-[#4db300] text-black"
                : "border-white/15 text-white/70 hover:border-white/50 hover:text-white"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Graphics() {
  usePageMeta("/graphics");
  const { data: projects, isLoading } = useProjects();
  const [showAllWtc, setShowAllWtc] = useState(false);

  const find = (title: string) => projects?.find((p) => p.title === title);

  const featured = ["Nelson Jantjie Ultrasound Diagnostics", "Boontjieskraal & The Look"];
  const moreLogos = ["WholenessWithD Logo", "Mkholo Logo", "Godfidence Logo"];
  const recentChurch = ["Grace Empowered Logo", "The Well Church"];
  const earlyChurch = projects?.filter((p) => p.tags?.includes("Church")) ?? [];

  const wtc = find("WeThinkCode Branding");
  const social = find("WeThinkCode Social Media");
  const hoodies = find("WeThinkCode Graduation Hoodies");
  const report = wtc?.gallery?.slice(0, 6) ?? [];
  const [poster, cert1, cert2] = wtc?.gallery?.slice(6) ?? [];
  const hoodiePanels = hoodies?.gallery?.slice(1) ?? [];
  const hoodieOverview = hoodies?.gallery?.[0];

  // On phones the extra WeThinkCode_ work sits behind a button.
  const extra = showAllWtc ? "" : "hidden md:block";

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white font-display">
      <Navigation />

      <PageHero
        videoSrc={graphicsVideo}
        title="Graphics"
        description="My graphic design journey started in my early teens, making stuff for my home church. From there I built a small business, worked on personal projects, and eventually designed at WeThinkCode_ (the software development academy I attended)."
        showGradient={false}
        darkText={true}
        className="min-h-0 pt-20 pb-12 md:pt-12 md:pb-8"
      >
        {/* Keeps the hero at its original height so the video's title text stays in view. */}
        <div aria-hidden="true" className="h-0 md:h-[43px]" />
      </PageHero>

      <SectionBar />

      <main className="container mx-auto px-6 py-20 md:py-24 max-w-7xl space-y-28 md:space-y-36">
        {isLoading && <Loader2 className="w-10 h-10 animate-spin text-[#66ff00] mx-auto" />}

        {/* LOGOS AND BRANDS */}
        <section id="logos-and-brands" className="scroll-mt-40 space-y-12">
          <SectionTitle>Logos and Brands</SectionTitle>
          <div className="space-y-10">
            {featured.map((t, i) => {
              const p = find(t);
              return p ? <ProjectCard key={t} project={p} index={i} variant="feature" reverse={i % 2 === 1} /> : null;
            })}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {moreLogos.map((t, i) => {
              const p = find(t);
              return p ? <ProjectCard key={t} project={p} index={i} /> : null;
            })}
          </div>
        </section>

        {/* WETHINKCODE_ */}
        {wtc && (
          <section id="wethinkcode" className="scroll-mt-40 space-y-14">
            <div className="space-y-6">
              <SectionTitle>WeThinkCode_</SectionTitle>
              <p className="text-white/60 text-lg leading-relaxed max-w-2xl">
                Design work for WeThinkCode_'s own marketing, from the annual report and certificates to ads and the
                graduating class's hoodies.
              </p>
            </div>

            <div className="space-y-6">
              <SubTitle title="Annual Report" />
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
                {report.map((img, i) => (
                  <Frame key={img} src={img} alt={`WeThinkCode_ annual report ${i + 1}`} className="aspect-[3/2]" />
                ))}
              </div>
            </div>

            {poster && (
              <div className="space-y-6">
                <SubTitle title="Event Poster and Certificates" />
                <div className="grid grid-cols-2 gap-3 md:gap-6">
                  <Frame src={poster} alt="WeThinkCode_ information session poster" className="row-span-2" />
                  <Frame src={cert1} alt="WeThinkCode_ certificate of achievement" className="aspect-[3/2]" />
                  <Frame src={cert2} alt="WeThinkCode_ certificate of achievement, second view" className="aspect-[3/2]" />
                </div>
              </div>
            )}

            {social?.gallery && (
              <div className={`space-y-6 ${extra}`}>
                <SubTitle title="LinkedIn Banners"  />
                <Carousel id="social-carousel" images={social.gallery} alt="LinkedIn banner" />
              </div>
            )}

            <div className={`space-y-6 ${extra}`}>
              <SubTitle title="Display Ads" note="Google and LinkedIn ad sets, laid out in the standard ad sizes." />
              <Carousel id="ads-carousel" images={DISPLAY_ADS} alt="Display ad set" />
            </div>

            {hoodies && (
              <div className={`space-y-6 ${extra}`}>
                <SubTitle title="Graduation Hoodies" note="Concepts for the Class of 2022 hoodie, and the final design." />
                <div className="grid grid-cols-3 gap-3 md:gap-6">
                  {hoodiePanels.map((img, i) => (
                    <Frame key={img} src={img} alt={`Graduation hoodie concepts ${i + 1}`} className="aspect-[1600/2263]" />
                  ))}
                </div>
                {hoodieOverview && (
                  <Frame src={hoodieOverview} alt="Final graduation hoodie, all sides" className="max-w-3xl mx-auto" />
                )}
              </div>
            )}

            {!showAllWtc && (
              <button
                onClick={() => setShowAllWtc(true)}
                className="md:hidden w-full flex items-center justify-center gap-2 py-4 rounded-full border border-white/15 text-xs tracking-widest uppercase text-white/80"
              >
                Show more WeThinkCode_ work <ChevronDown className="w-4 h-4" />
              </button>
            )}
          </section>
        )}

        {/* LOGO REDRAWS */}
        <section id="logo-redraws" className="scroll-mt-40 space-y-12">
          <div className="space-y-6">
            <SectionTitle>Logo Redraws</SectionTitle>
            <p className="text-white/60 text-lg leading-relaxed max-w-2xl">
              Some clients only had a blurry JPEG of their logo. I rebuilt them as clean vectors so they print sharp at any
              size and come in versions for light and dark backgrounds.
            </p>
          </div>

          <div className="space-y-6">
            <SubTitle title="RB Gifts and Apparel" note="Drag the slider to compare the file the client sent with the redraw." />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <BeforeAfter before="/img/rb-before-full.webp" after="/img/rb-after-full.webp" label="Full logo" />
              <BeforeAfter before="/img/rb-before-mark.webp" after="/img/rb-after-mark.webp" label="Logo mark" />
            </div>
          </div>

          <div className="space-y-6">
            <SubTitle title="Lenyora Civil & Construction" note="Drag to compare the client's original with the redraw, alongside the colour, light and dark versions." />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <BeforeAfter before="/img/lenyora-before.webp" after="/img/lenyora-after.webp" label="Full logo" />
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {LENYORA.map((img, i) => (
                  <Frame key={img} src={img} alt={`Lenyora logo version ${i + 1}`} className="aspect-[1191/842]" />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CHURCH */}
        <section id="church" className="scroll-mt-40 space-y-14 pb-12">
          <SectionTitle>Church</SectionTitle>

          <div className="space-y-6">
            <SubTitle title="Logos and Graphics" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {recentChurch.map((t, i) => {
                const p = find(t);
                return p ? <ProjectCard key={t} project={p} index={i} /> : null;
              })}
            </div>
          </div>

          <div className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-4">
                <SubTitle title="Where It All Began" />
                <p className="text-xl md:text-2xl text-white/70 leading-relaxed font-light">
                  When COVID hit, church moved online almost overnight, and suddenly every service, meeting and event
                  needed its own graphic. As my church's designer, that kept me very busy.
                </p>
              </div>
              <Frame src="/img/Church-Home_1764787849253_1768301139380.webp" alt="Church@Home graphic" className="shadow-2xl" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {earlyChurch.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer variant="dark" />
    </div>
  );
}
