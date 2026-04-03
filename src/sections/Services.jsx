import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import { services } from "../data/siteData";

export default function Services() {
  return (
    <SectionWrapper id="services">
      <div className="mb-10">
        <p className="section-kicker">Services</p>
        <h2 className="section-title">What we do best</h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {services.map((service, idx) => (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            whileHover={{ y: -5 }}
            className="surface-card group rounded-3xl p-6 transition hover:shadow-glow"
          >
            <div className="surface-soft accent-text inline-flex rounded-2xl p-3 transition group-hover:text-primary">
              <service.icon size={20} />
            </div>
            <h3 className="text-primary mt-5 text-xl font-semibold">{service.title}</h3>
            <p className="text-secondary mt-3 max-w-md text-sm leading-relaxed">{service.description}</p>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
