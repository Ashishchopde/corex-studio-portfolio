import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import { processSteps } from "../data/siteData";

export default function Process() {
  return (
    <SectionWrapper id="process">
      <div className="mb-10">
        <p className="section-kicker">Workflow</p>
        <h2 className="section-title">Our Process</h2>
        <p className="section-text mt-4">Creating User-Friendly Digital Experiences</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {processSteps.map((step, idx) => (
          <motion.article
            key={step.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            whileHover={{ y: -4 }}
            className="surface-card group rounded-2xl p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="surface-soft accent-text inline-flex rounded-xl p-2.5">
                <step.icon size={18} />
              </div>
              <span className="text-muted text-xs font-semibold">0{idx + 1}</span>
            </div>
            <h3 className="text-primary text-lg font-semibold">{step.title}</h3>
            <p className="text-secondary mt-2 text-sm leading-relaxed">{step.description}</p>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
