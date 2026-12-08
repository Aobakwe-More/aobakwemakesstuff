import { usePageMeta } from "@/hooks/use-page-meta";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { SectionBar } from "@/components/SectionBar";
import { YouTubeLite } from "@/components/YouTubeLite";
import videoEditsVideo from "@assets/website_makes_video_edits_1768047856234.mp4";

const SECTIONS = [
  { label: "Latest Work", id: "latest" },
  { label: "Older Work", id: "older" },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-left space-y-4">
      <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase font-display">{children}</h2>
      <div className="w-24 h-1 bg-[#4db300]" />
    </div>
  );
}

function VerticalVideo({ src, label }: { src: string; label: string }) {
  return (
    <figure className="flex flex-col gap-3 h-full">
      <div className="relative flex-1 min-h-[420px] md:min-h-0 aspect-[9/16] md:aspect-auto rounded-xl overflow-hidden shadow-xl bg-black">
        <video controls preload="metadata" playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src={src} type="video/mp4" />
        </video>
      </div>
      <figcaption className="text-sm font-medium">{label}</figcaption>
    </figure>
  );
}

export default function VideoEdits() {
  usePageMeta("/video");

  return (
    <div className="min-h-screen bg-white text-black font-display">
      <Navigation />

      <PageHero 
        videoSrc={videoEditsVideo}
        title="Video Edits"
        description="I’ve always had an on-and-off relationship with editing…maybe because it often takes so much time and effort to end up with a video shorter than the duration it took to create😅 The one thing you can count on is that it’s always worth the effort🤭"
        className="min-h-0 pt-20 pb-12 md:min-h-[60vh] md:pt-12 md:pb-32"
        showGradient={false}
        darkText={true}
      />

      <SectionBar sections={SECTIONS} theme="light" />

      <main className="container mx-auto px-6 pt-14 pb-20 md:pt-16 md:pb-24 max-w-7xl space-y-28 md:space-y-36">
        {/* LATEST */}
        <section id="latest" className="scroll-mt-40 space-y-12">
          <SectionTitle>My latest work in the real world</SectionTitle>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8 items-stretch">
            <div className="lg:col-span-2 space-y-8">
              <YouTubeLite id="fDWLfYXxtO4" title="What They Don't Tell Us About Balancing Everything" channel="BAXBARA" size="large" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <YouTubeLite id="tV3vBL1-SxQ" title="He Turned It" channel="AOBAKWE" />
                <YouTubeLite id="qpD7XSEGmOs" title="new beginnings | visual journal #001" channel="AOBAKWE" />
              </div>
            </div>

            <figure className="flex flex-col gap-3">
              <div className="flex-1 flex justify-center rounded-xl overflow-hidden shadow-xl border border-black/5 bg-white">
                <iframe
                  src="https://www.instagram.com/reel/DRE6X_iCAVR/embed/captioned/"
                  title="Instagram reel"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  loading="lazy"
                  className="w-full min-h-[620px] max-w-[420px]"
                ></iframe>
              </div>
              <figcaption className="text-xs text-black/50">On Instagram</figcaption>
            </figure>
          </div>
        </section>

        {/* OLDER */}
        <section id="older" className="scroll-mt-40 space-y-12 pb-12">
          <SectionTitle>Some older work…</SectionTitle>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-8 items-stretch">
            <div className="lg:col-span-3 grid grid-cols-2 gap-4 md:gap-8">
              <VerticalVideo src="/video/edgars.mp4" label="Edgars" />
              <VerticalVideo src="/video/perfume-asmr.mp4" label="Perfume ASMR" />
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8 content-start">
              <YouTubeLite id="Wh0lUHfxWX0" title="ADMIT IT! We are ALL tired." />
              <YouTubeLite id="K3ZbnviPRPM" title="MNCV VLOG: Spend A Chilled Weekend With Us 🤪" channel="BAXBARA" />
            </div>
          </div>
        </section>
      </main>

      <Footer variant="dark" />
    </div>
  );
}
