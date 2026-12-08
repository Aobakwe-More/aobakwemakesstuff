import { cn } from "@/lib/utils";

const EMAIL = "aobakwemore1@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/aobakwe-more/";

export function Footer({ variant = "default" }: { variant?: "default" | "dark" }) {
  const isDark = variant === "dark";
  const linkClass = cn(
    "underline-offset-4 hover:underline transition-colors",
    isDark ? "hover:text-white" : "hover:text-[#4db300]"
  );

  return (
    <footer className={cn(
      "border-t border-border mt-20 backdrop-blur-sm",
      isDark ? "bg-[#1a1a1a] border-white/10" : "bg-background/50"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className={cn(
          "flex flex-col md:flex-row justify-between items-center gap-8 text-sm font-medium tracking-wide uppercase",
          isDark ? "text-white/70" : "text-foreground"
        )}>
          <div className="flex-1 text-center md:text-left">Aobakwe Makes Stuff</div>
          <div className="flex-1 text-center">Gauteng, South Africa</div>
          <div className="flex-1 flex flex-col items-center md:items-end gap-2">
            <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={linkClass}>
              LinkedIn
            </a>
          </div>
        </div>
        <div className="mt-8 text-center text-sm font-medium tracking-wide uppercase text-[#4db300]">
          © {new Date().getFullYear()} All rights reserved.
        </div>
      </div>
    </footer>
  );
}
