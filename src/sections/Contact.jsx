import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import MagneticButton from "../components/MagneticButton";
import { socialLinks } from "../data/siteData";

export default function Contact() {
  return (
    <SectionWrapper id="contact" className="pb-14">
      <div className="surface-card grid gap-10 rounded-3xl p-6 md:p-10 lg:grid-cols-[1fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, x: -22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-kicker">Contact</p>
          <h2 className="section-title">
            Let's shape your next digital launch.
          </h2>
          <p className="text-secondary mt-5 max-w-md">
            Tell us about your project goals, timelines, and direction. We'll
            reply with a tailored plan.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="surface-soft text-secondary rounded-full px-4 py-2 text-sm transition hover:-translate-y-0.5 hover:text-primary"
              >
                {social.name}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <label className="block">
            <span className="text-secondary mb-2 block text-sm">Name</span>
            <input
              type="text"
              className="input-surface w-full rounded-2xl px-4 py-3"
              placeholder="Your name"
            />
          </label>

          <label className="block">
            <span className="text-secondary mb-2 block text-sm">Email</span>
            <input
              type="email"
              className="input-surface w-full rounded-2xl px-4 py-3"
              placeholder="you@company.com"
            />
          </label>

          <label className="block">
            <span className="text-secondary mb-2 block text-sm">Message</span>
            <textarea
              rows="5"
              className="input-surface w-full rounded-2xl px-4 py-3"
              placeholder="Tell us about your project"
            />
          </label>

          <MagneticButton
            type="submit"
            className="inline-flex items-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition hover:bg-slate-100"
          >
            Send Message
          </MagneticButton>
        </motion.form>
      </div>
    </SectionWrapper>
  );
}
