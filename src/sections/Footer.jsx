import { Instagram, Linkedin } from "lucide-react";
import { footerServices, quickLinks } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-[var(--border)] px-6 pb-7 pt-12 md:px-10">
      <div className="mx-auto grid w-full max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <p className="text-primary text-lg font-semibold tracking-wide">Corex Studio</p>
          <p className="text-secondary mt-3 max-w-xs text-sm">We build modern digital experiences.</p>
        </div>

        <div>
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.12em]">Quick Links</p>
          <ul className="mt-4 space-y-2">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-secondary text-sm transition hover:text-primary">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.12em]">Services</p>
          <ul className="mt-4 space-y-2">
            {footerServices.map((service) => (
              <li key={service} className="text-secondary text-sm">
                {service}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
        <div className="flex items-center gap-3">
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="surface-soft text-secondary rounded-full p-2 transition hover:text-primary"
          >
            <Linkedin size={16} />
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="surface-soft text-secondary rounded-full p-2 transition hover:text-primary"
          >
            <Instagram size={16} />
          </a>
        </div>

        <p className="text-muted text-sm">© 2026 Corex Studio. All rights reserved.</p>
      </div>
    </footer>
  );
}