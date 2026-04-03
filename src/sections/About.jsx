import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import { aboutItems } from "../data/siteData";

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
        >
          <p className="section-kicker">About Corex</p>
          <h2 className="section-title">Designing with intent. Building with precision.</h2>
          <p className="section-text mt-6 max-w-2xl">
            Corex Studio is a creative digital agency focused on premium web and product experiences. We
            partner with startups and brands to launch work that is fast, memorable, and deeply human.
          </p>
        </motion.div>

        <div className="grid gap-4">
          {aboutItems.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="glass-panel rounded-2xl p-5"
            >
              <item.icon className="mb-4 accent-text" size={20} />
              <h3 className="text-primary text-lg font-semibold">{item.title}</h3>
              <p className="text-secondary mt-2 text-sm leading-relaxed">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
