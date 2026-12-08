import { motion } from "framer-motion";
import { Link } from "wouter";
const abkPhoto = "/img/aobakwe-hero.webp";
const amsLogo = "/img/AMS_LogoTransparent_White_1768045691519.webp";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-between overflow-hidden bg-black text-white pt-0 pb-8 md:pt-0 md:pb-6">
      {/* Background Image Wash */}
      <div className="absolute inset-x-0 top-0 h-[100svh] md:h-auto md:inset-0 z-0">
        <img 
          src={abkPhoto} 
          alt="Portrait of Aobakwe More" 
          className="w-full h-full object-cover opacity-80 object-[center_top] md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/40" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-black md:hidden" />
      </div>

      {/* Top Logo Section */}
      <div className="relative z-20 text-center w-full mt-[11svh] md:-mt-10">
        <img 
          src={amsLogo} 
          alt="Aobakwe Makes Stuff" 
          className="h-24 md:h-48 mx-auto object-contain"
        />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 w-full px-6 flex flex-col md:flex-row md:justify-between items-center md:items-end gap-12 md:gap-0 -mt-6 md:mt-16">
        {/* Left Text */}
        <div className="order-2 md:order-none md:max-w-xs lg:max-w-sm space-y-1 md:space-y-4 text-sm md:text-base font-light leading-relaxed drop-shadow-lg text-left md:ml-12 lg:ml-24">
          <p>Hi there!</p>
          <p>My name is Aobakwe, but most people just call me ABK :)</p>
          <p className="max-w-[320px]">
            I've always been a bit of a jack-of-all-trades, and yes, the long-forgotten rest of the saying definitely applies:
          </p>
          <p className="italic font-normal">
            Jack of all trades, master of none...
            <motion.span 
              className="relative inline not-italic font-bold text-white ml-1"
              initial={{ backgroundSize: "0% 100%" }}
              whileInView={{ backgroundSize: "100% 100%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              style={{
                backgroundImage: "linear-gradient(to right, #3d8c00, #3d8c00)",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "0 0",
              }}
            >
              but oftentimes better than master of one.
            </motion.span>
          </p>
        </div>

        {/* On phones this keeps the face clear: logo above the head, text below it */}
        <div className="order-1 h-[46svh] md:hidden" />

        {/* Right Text */}
        <div className="order-3 md:order-none md:max-w-xs lg:max-w-sm space-y-4 md:space-y-6 text-sm md:text-base font-light leading-relaxed drop-shadow-lg text-left md:text-right md:mr-12 lg:mr-24 pb-0">
          <p>
            Since my teen years, I've grown in different skills and creative interests. 
            Some were just hobbies, some were entrepreneurial, and some even became career stepping stones. 
            This website is a showcase, if you will, of the things I've built and explored along the way.
          </p>
          <p className="font-normal opacity-90">
            Have a look around:
          </p>
        </div>
      </div>

      {/* Bottom Navigation Buttons */}
      <div className="relative z-20 w-full max-w-4xl px-6 mb-2 md:mb-0 flex flex-col items-center gap-5">
      <div className="flex flex-col md:flex-row gap-4 w-full">
        <Link
          href="/graphics"
          className="flex-1 block text-center py-4 px-6 border-2 border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300 text-[10px] tracking-widest uppercase font-medium"
        >
          Aobakwe makes graphics
        </Link>
        <Link
          href="/video"
          className="flex-1 block text-center py-4 px-6 border-2 border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300 text-[10px] tracking-widest uppercase font-medium"
        >
          Aobakwe makes video edits
        </Link>
      </div>
      <div className="flex gap-6 text-[11px] tracking-widest uppercase text-white/80">
        <a href="mailto:aobakwemore1@gmail.com" className="hover:text-white underline-offset-4 hover:underline">
          Email me
        </a>
        <a
          href="https://www.linkedin.com/in/aobakwe-more/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white underline-offset-4 hover:underline"
        >
          LinkedIn
        </a>
      </div>
      </div>
    </section>
  );
}
