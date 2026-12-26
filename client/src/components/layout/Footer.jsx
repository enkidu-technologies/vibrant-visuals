import { ArrowUpRight, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const quickLinks = [
  { name: "Home", to: "/" },
  { name: "About Us", to: "/about" },
  { name: "Publications", to: "/#publications" },
  { name: "Contact", to: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-heading text-white">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3" aria-label="Vibrant Visuals home">
              <span className="flex size-11 items-center justify-center rounded-xl bg-secondary">
                <Sparkles size={22} />
              </span>
              <span>
                <span className="block text-lg font-extrabold">Vibrant Visuals</span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                  Media Private Limited
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
              Bringing ideas to life through creativity, knowledge and meaningful storytelling.
            </p>
          </div>

          <div>
            <h2 className="mb-5 text-base font-bold">Quick Links</h2>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-white/60 transition hover:text-secondary">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-base font-bold">Get in Touch</h2>
            <div className="space-y-4">
              <a href="mailto:info@vibrantvisualsmedia.com" className="flex items-start gap-3 text-sm text-white/60 transition hover:text-white">
                <Mail size={17} className="mt-0.5 shrink-0 text-secondary" />
                info@vibrantvisualsmedia.com
              </a>
              <div className="flex items-start gap-3 text-sm text-white/60">
                <Phone size={17} className="mt-0.5 shrink-0 text-secondary" />
                Contact us for business enquiries
              </div>
              <div className="flex items-start gap-3 text-sm text-white/60">
                <MapPin size={17} className="mt-0.5 shrink-0 text-secondary" />
                India
              </div>
            </div>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-secondary px-5 py-3 text-sm font-bold text-white transition hover:bg-primary"
            >
              Start a Conversation <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <p className="pt-7 text-center text-xs text-white/50 sm:text-left">
          © {new Date().getFullYear()} Vibrant Visuals Media Private Limited. All rights reserved.
        </p>
      </div>
    </footer>
  );
}