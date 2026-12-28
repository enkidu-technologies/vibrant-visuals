
import {
  ArrowUpRight,
  Mail,
  MapPin,
  ArrowRight,
  Phone,
} from "lucide-react";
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
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-border/70 bg-white/90 shadow-[0_20px_70px_rgba(32,33,59,0.07)] backdrop-blur-2xl">

        {/* Main Footer */}
        <div className="grid gap-12 p-7 sm:p-10 lg:grid-cols-[1.25fr_0.65fr_1.1fr] lg:gap-14 lg:p-14">

          {/* Brand Column */}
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
              educates and connects society through meaningful stories
              and perspectives.
            </p>

            {/* Parenting Insight Card */}
            <div className="group mt-8 max-w-md rounded-2xl border border-[#202B46]/10 bg-[#F8F9FC] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7">

              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#202B46]">
                  Our Publication
                </span>

                <ArrowUpRight
                  size={21}
                  className="text-[#D6A900] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>

              <h3 className="mt-5 text-2xl font-extrabold leading-tight text-[#202B46]">
                Better Parenting Starts Here.
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#202B46]/75">
                Discover expert guidance, meaningful insights and
                practical advice for today's parents.
              </p>

              <a
                href="https://parentinginsight.in/"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#FFD000] bg-[#FFD000] px-5 py-3 text-sm font-bold text-[#202B46] transition-all duration-300 hover:border-[#202B46] hover:bg-[#202B46] hover:text-[#FFD000]"
              >
                Explore Parenting Insight
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-heading">
              Explore
            </h2>

            <div className="mt-6 h-0.5 w-10 rounded-full bg-primary" />

            <ul className="mt-7 space-y-5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  {link.isAnchor ? (
                    <a
                      href={link.to}
                      className="group inline-flex items-center gap-2 text-sm text-body transition-colors hover:text-primary"
                    >
                      <ArrowRight
                        size={14}
                        className="-ml-5 opacity-0 transition-all group-hover:ml-0 group-hover:opacity-100"
                      />
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-2 text-sm text-body transition-colors hover:text-primary"
                    >
                      <ArrowRight
                        size={14}
                        className="-ml-5 opacity-0 transition-all group-hover:ml-0 group-hover:opacity-100"
                      />
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="rounded-2xl border border-primary/10 bg-[#F8F9FC] p-6 sm:p-8">

            <div className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Mail size={20} />
              </span>

              <div>
                <h2 className="text-lg font-bold text-heading">
                  Let's Connect.
                </h2>
                <p className="mt-0.5 text-xs text-body">
                  We'd love to hear from you.
                </p>
              </div>
            </div>

            {/* Email */}
            <a
              href="mailto:info@vibrant-visuals.in"
              className="mt-6 flex items-center gap-3 text-sm font-semibold text-heading transition-colors hover:text-primary"
            >
              <Mail size={16} className="shrink-0 text-primary" />
              <span className="break-all">
                info@vibrant-visuals.in
              </span>
            </a>

            {/* Phone */}
            <a
              href="tel:+919355262323"
              className="mt-4 flex items-center gap-3 text-sm font-semibold text-heading transition-colors hover:text-primary"
            >
              <Phone size={16} className="shrink-0 text-primary" />
              +91 93552 62323
            </a>

            {/* Corporate Office */}
            <div className="mt-7 border-t border-border/70 pt-6">
              <div className="flex items-center gap-2.5">
                <MapPin size={17} className="shrink-0 text-secondary" />
                <h3 className="text-sm font-bold text-heading">
                  Corporate Office
                </h3>
              </div>

              <p className="mt-2 pl-[27px] text-sm leading-6 text-body">
                Innov8 Okhla 211, Okhla Industrial Estate,
                Phase - 3, New Delhi - 110020
              </p>
            </div>

            {/* Registered Office */}
            <div className="mt-5 border-t border-border/70 pt-5">
              <div className="flex items-center gap-2.5">
                <MapPin size={17} className="shrink-0 text-secondary" />
                <h3 className="text-sm font-bold text-heading">
                  Registered Office
                </h3>
              </div>

              <p className="mt-2 pl-[27px] text-sm leading-6 text-body">
                S8, S Block, Sector 12, Noida, India - 201301
              </p>
            </div>

            {/* Contact Button */}
            <Link
              to="/contact"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
            >
              Get in Touch
              <ArrowUpRight size={17} />
            </Link>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mx-7 flex flex-col gap-3 border-t border-border/70 py-6 text-center sm:mx-10 sm:flex-row sm:items-center sm:justify-between sm:text-left lg:mx-14">

          <p className="text-xs leading-6 text-body">
            © {new Date().getFullYear()} Vibrant Visuals Media Private Limited.
            All rights reserved.
          </p>

          <p className="text-xs leading-6 text-body">
            Parenting Insight is a brand of Vibrant Visuals Media Pvt. Ltd.
          </p>

        </div>
      </div>
    </footer>
  );
}
