import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import { testimonials } from "../data/siteData";

export default function Testimonials() {
  return (
    <SectionWrapper id="testimonials">
      <div className="mb-10">
        <p className="section-kicker">Client Voices</p>
        <h2 className="section-title">What our happy clients say about us</h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {testimonials.map((item, idx) => (
          <motion.article
            key={item.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, delay: idx * 0.06 }}
            className="surface-card rounded-2xl p-6"
          >
            <p className="text-secondary text-sm leading-relaxed">"{item.quote}"</p>
            <div className="mt-5">
              <p className="text-primary text-sm font-semibold">{item.name}</p>
              <p className="text-muted text-xs">{item.role}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}