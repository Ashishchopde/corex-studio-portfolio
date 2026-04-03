import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import { tools } from "../data/siteData";

export default function ToolsTechnologies() {
  return (
    <SectionWrapper id="tools">
      <div className="mb-10">
        <p className="section-kicker">Capabilities</p>
        <h2 className="section-title">Tools & Technologies</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {tools.map((tool, idx) => (
          <motion.article
            key={tool.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            className="surface-card group rounded-2xl p-5"
          >
            <div className="surface-soft accent-text inline-flex rounded-xl p-2.5">
              <tool.icon size={20} />
            </div>
            <p className="text-primary mt-4 text-sm font-semibold">{tool.name}</p>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
