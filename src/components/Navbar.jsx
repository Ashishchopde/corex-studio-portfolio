import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks } from "../data/siteData";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ theme, toggleTheme }) {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMenuOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 py-4">
      <nav
        className={`w-full max-w-7xl rounded-2xl border transition ${
          isScrolled ? "glass-panel shadow-soft" : "surface-soft"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-3 md:px-7">
          <button
            type="button"
            onClick={() => handleNavClick("#home")}
            className="text-primary text-sm font-semibold tracking-[0.18em]"
          >
            COREX STUDIO
          </button>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-secondary group relative text-sm transition hover:text-primary"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-violet-300 to-fuchsia-400 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <button
              type="button"
              className="surface-soft text-primary inline-flex h-10 w-10 items-center justify-center rounded-full transition md:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="border-t border-[var(--border)] px-5 py-4 md:hidden"
            >
              <div className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.href)}
                    className="text-secondary rounded-xl px-3 py-2 text-left transition hover:bg-white/10 hover:text-primary"
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
