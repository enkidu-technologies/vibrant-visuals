import { ArrowUpRight, Mail, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const quickLinks = [
  { name: "Home", to: "/" },
  { name: "About Us", to: "/about" },
  { name: "Publications", to: "/#publications", isAnchor: true },
  { name: "Contact", to: "/contact" },
];

export default function Footer() {
  return (
    <footer className="px-4 pb-4 pt-16 sm:px-6 sm:pb-6 sm:pt-24">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-border/70 bg-white/75 shadow-[0_20px_70px_rgba(32,33,59,0.07)] backdrop-blur-2xl">
        {/* Main Footer */}
        <div className="grid gap-12 p-7 sm:p-10 lg:grid-cols-[1.5fr_0.7fr_1fr] lg:gap-16 lg:p-14">
          {/* Brand */}
          <div>
            <Link
              to="/"
              aria-label="Vibrant Visuals home"
              className="inline-flex items-center gap-3"
            >
              <img
                src="/logo.png"
                alt="Vibrant Visuals logo"
                className="size-12 rounded-xl object-contain"
              />
              <span>
                <span className="block text-lg font-extrabold tracking-tight text-heading">
                  Vibrant Visuals
                </span>
                <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.19em] text-body">
                  Media Private Limited
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-body">
              Creating and publishing socially useful media that informs,
              educates and connects society through meaningful stories and
              perspectives.
            </p>

            <a
              href="https://parentinginsight.in/"
              target="_blank"
              rel="noreferrer"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-secondary"
            >
              Explore Parenting Insight
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-heading">
              Explore
            </h2>

            <ul className="mt-6 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  {link.isAnchor ? <a
                    href={link.to}
                    className="group inline-flex items-center gap-2 text-sm text-body transition-colors hover:text-primary"
                  >
                    <ArrowRight
                      size={14}
                      className="-ml-5 opacity-0 transition-all group-hover:ml-0 group-hover:opacity-100"
                    />
                    {link.name}
                  </a> : <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 text-sm text-body transition-colors hover:text-primary"
                  >
                    <ArrowRight
                      size={14}
                      className="-ml-5 opacity-0 transition-all group-hover:ml-0 group-hover:opacity-100"
                    />
                    {link.name}
                  </Link>}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="rounded-2xl border border-primary/10 bg-[#F8F9FC] p-6 sm:p-7">
            <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Mail size={19} />
            </span>

            <h2 className="mt-5 text-xl font-bold text-heading">
              Let's Connect.
            </h2>

            <p className="mt-2 text-sm leading-6 text-body">
              Have a question or an idea? We'd love to hear from you.
            </p>

            <a
              href="mailto:info@vibrantvisualsmedia.com"
              className="mt-5 block break-all text-sm font-semibold text-primary transition-colors hover:text-secondary"
            >
              info@vibrantvisualsmedia.com
            </a>

            <div className="mt-4 flex items-center gap-2 text-sm text-body">
              <MapPin size={16} className="shrink-0 text-secondary" />
              India
            </div>

            <Link
              to="/contact"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/15 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
            >
              Get in Touch
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mx-7 flex flex-col gap-3 border-t border-border/70 py-6 text-center sm:mx-10 sm:flex-row sm:items-center sm:justify-between sm:text-left lg:mx-14">
          <p className="text-xs text-body">
            © {new Date().getFullYear()} Vibrant Visuals Media Private Limited.
            All rights reserved.
          </p>

          <p className="text-xs text-body">
            Parenting Insight is a brand of Vibrant Visuals Media Pvt. Ltd.
          </p>
        </div>
      </div>
    </footer>
  );
}
