import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";

export default function UserExperience() {
  return (
    <SectionWrapper id="experience">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55 }}
        className="surface-card mx-auto max-w-4xl rounded-3xl p-7 md:p-10"
      >
        <p className="section-kicker">User Experience</p>
        <h2 className="section-title">Creating User-Friendly Digital Experiences</h2>
        <p className="section-text mt-5 max-w-3xl">
          We design every touchpoint around clarity and ease of use. From navigation and interface decisions to loading speed and interaction flow, Corex Studio focuses on seamless, high-performance experiences that feel intuitive from the first click.
        </p>
      </motion.div>
    </SectionWrapper>
  );
}