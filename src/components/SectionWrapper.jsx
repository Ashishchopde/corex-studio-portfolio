import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function SectionWrapper({ id, className = "", children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.45, 1, 1, 0.5]);

  return (
    <section
      id={id}
      ref={ref}
      className={`relative z-20 mx-auto w-full max-w-7xl px-6 py-20 md:px-10 md:py-28 ${className}`}
    >
      <motion.div style={{ y, opacity }}>{children}</motion.div>
    </section>
  );
}
