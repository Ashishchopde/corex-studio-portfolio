import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import MagneticButton from "../components/MagneticButton";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const goTo = (selector) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="relative z-20 flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-36 md:px-10">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
        <div className="hero-ambient-glow absolute -left-24 top-20 h-64 w-64 rounded-full md:h-80 md:w-80" />
        <div className="hero-ambient-glow-alt absolute -right-20 bottom-10 h-72 w-72 rounded-full md:h-96 md:w-96" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="relative z-30 max-w-3xl">
          <motion.p
            custom={0.1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="surface-soft text-secondary mb-7 inline-flex rounded-full border px-4 py-2 text-xs uppercase tracking-[0.22em]"
          >
            Creative Digital Agency
          </motion.p>

          <motion.h1
            custom={0.2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="max-w-4xl text-balance text-[3rem] font-semibold leading-[1.01] tracking-[-0.03em] text-primary md:text-[5.1rem]"
          >
            We Build <span className="hero-title-highlight">Digital Experiences</span>
          </motion.h1>

          <motion.p
            custom={0.35}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-secondary mt-9 max-w-2xl text-lg leading-[1.82]"
          >
            Corex Studio creates thoughtful interfaces, immersive websites, and modern product journeys for
            ambitious brands.
          </motion.p>

          <motion.div
            custom={0.5}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-11 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => goTo("#works")}
              className="hero-primary-btn group inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition"
            >
              View Work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton
              onClick={() => goTo("#contact")}
              className="hero-secondary-btn inline-flex items-center rounded-full px-7 py-3 text-sm font-semibold transition"
            >
              Get in Touch
            </MagneticButton>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 scale-110 rounded-[2.2rem] bg-gradient-to-br from-violet-500/12 to-fuchsia-400/12 blur-3xl"
          />
          <motion.div
            aria-hidden
            animate={{ y: [0, 8, 0], x: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
            className="pointer-events-none absolute -left-12 -top-12 z-10 h-32 w-32 rounded-full bg-violet-400/18 blur-3xl md:-left-16 md:-top-14 md:h-36 md:w-36"
          />
          <motion.div
            aria-hidden
            animate={{ y: [0, -10, 0], x: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-12 -right-10 z-10 h-36 w-36 rounded-full bg-fuchsia-400/16 blur-3xl md:-bottom-14 md:-right-14 md:h-40 md:w-40"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20"
            whileHover={{ scale: 1.015 }}
          >
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="hero-stack-shell rounded-3xl p-7 md:p-8"
            >
              <div className="relative z-30">
                <p className="text-muted text-xs uppercase tracking-[0.2em]">Featured Stack</p>
                <div className="mt-6 space-y-3.5">
                  {["Brand Strategy", "UI/UX Systems", "Web Engineering", "Motion & Visuals"].map((item) => (
                    <div
                      key={item}
                      className="hero-stack-item text-secondary flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition duration-300 hover:-translate-y-0.5"
                    >
                      <Sparkles size={14} className="accent-text" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
