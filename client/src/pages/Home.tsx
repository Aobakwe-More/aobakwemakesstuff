import { usePageMeta } from "@/hooks/use-page-meta";
import { Hero } from "@/components/Hero";

export default function Home() {
  usePageMeta("/");
  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white selection:bg-[#66ff00]/30 font-display">
      <main>
        <Hero />
      </main>
    </div>
  );
}
