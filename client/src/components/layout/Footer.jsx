
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

const services = [
  "Digital Marketing",
  "Branding & Design",
  "Video Production",
  "Social Media Management",
  "Creative Advertising",
];

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-heading text-white">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="mb-5 inline-flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-xl font-black text-white">
                V
              </div>
              <div>
                <p className="text-lg font-extrabold">Vibrant Visuals</p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                  Media Private Limited
                </p>
              </div>
            </Link>
            <p className="max-w-xs text-sm leading-7 text-white/60">
              Bringing ideas to life through creativity, strategy and impactful
              digital experiences.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-lg border border-white/10 text-white/70 transition hover:border-secondary hover:bg-secondary hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-base font-bold">Quick Links</h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-white/60 transition hover:text-secondary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-base font-bold">Our Services</h3>
            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service} className="text-sm text-white/60">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-base font-bold">Get In Touch</h3>
            <div className="space-y-5">
              <div className="flex items-start gap-3 text-sm text-white/60">
                <Mail size={18} className="mt-0.5 shrink-0 text-secondary" />
                <span>info@vibrantvisualsmedia.com</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-white/60">
                <Phone size={18} className="mt-0.5 shrink-0 text-secondary" />
                <span>Contact us for business enquiries</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-white/60">
                <MapPin size={18} className="mt-0.5 shrink-0 text-secondary" />
                <span>India</span>
              </div>
            </div>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-secondary px-5 py-3 text-sm font-bold text-white transition hover:bg-primary"
            >
              Start a Project <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Vibrant Visuals Media Private Limited.
            All rights reserved.
          </p>
          <p className="text-xs text-white/50">
            Crafted with creativity <span className="text-secondary">♥</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
