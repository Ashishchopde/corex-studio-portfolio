import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function CursorGlow() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 150, damping: 25, mass: 0.3 });
  const smoothY = useSpring(y, { stiffness: 150, damping: 25, mass: 0.3 });

  useEffect(() => {
    const move = (event) => {
      x.set(event.clientX - 120);
      y.set(event.clientY - 120);
    };

    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ translateX: smoothX, translateY: smoothY }}
      className="pointer-events-none fixed left-0 top-0 z-10 h-60 w-60 rounded-full bg-gradient-to-r from-fuchsia-500/12 via-violet-400/10 to-fuchsia-500/12 blur-3xl"
    />
  );
}
