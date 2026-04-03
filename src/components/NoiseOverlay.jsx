export default function NoiseOverlay() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-10 opacity-[0.06] mix-blend-soft-light"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.22) 0.7px, transparent 0.7px)",
        backgroundSize: "3px 3px",
      }}
    />
  );
}
