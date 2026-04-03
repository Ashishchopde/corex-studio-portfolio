import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import CursorGlow from "./components/CursorGlow";
import Navbar from "./components/Navbar";
import NoiseOverlay from "./components/NoiseOverlay";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Process from "./sections/Process";
import Services from "./sections/Services";
import Testimonials from "./sections/Testimonials";
import ToolsTechnologies from "./sections/ToolsTechnologies";
import UserExperience from "./sections/UserExperience";
import Works from "./sections/Works";

function App() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const saved = localStorage.getItem("corex-theme");
    const preferred =
      saved ||
      (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");

    setTheme(preferred);
    document.documentElement.classList.toggle("dark", preferred === "dark");
  }, []);

  const toggleTheme = () => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      localStorage.setItem("corex-theme", next);
      return next;
    });
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={theme}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="relative min-h-screen overflow-hidden"
      >
        <div className="site-background-layer" aria-hidden />
        <div className="animated-gradient" aria-hidden />
        <div className="animated-gradient-alt" aria-hidden />
        <NoiseOverlay />
        <CursorGlow />

        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main className="relative z-20">
          <Hero />
          <About />
          <ToolsTechnologies />
          <Process />
          <UserExperience />
          <Works />
          <Services />
          <Testimonials />
          <Contact />
        </main>

        <Footer />
      </motion.div>
    </AnimatePresence>
  );
}

export default App;