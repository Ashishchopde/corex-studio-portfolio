import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import { projects } from "../data/siteData";

export default function Works() {
  return (
    <SectionWrapper id="works">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-kicker">Selected Works</p>
          <h2 className="section-title">Recent projects crafted for scale and style.</h2>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, idx) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: idx * 0.07 }}
            className="surface-card group relative overflow-hidden rounded-3xl p-6"
          >
            <div className="absolute inset-0 z-10 bg-gradient-to-br from-violet-500/0 via-violet-500/0 to-fuchsia-500/0 transition duration-500 group-hover:from-violet-500/14 group-hover:via-fuchsia-400/8 group-hover:to-fuchsia-500/14" />
            <motion.div whileHover={{ scale: 1.02 }} className="relative z-20">
              <div className="surface-soft mb-8 aspect-[5/4] rounded-2xl p-4">
                <div className="h-full w-full rounded-xl border border-dashed border-[var(--border)]" />
              </div>
              <p className="text-muted text-xs uppercase tracking-[0.18em]">{project.category}</p>
              <h3 className="text-primary mt-2 text-xl font-semibold">{project.title}</h3>
              <button className="accent-text mt-4 text-sm transition group-hover:text-primary">View Project</button>
            </motion.div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
