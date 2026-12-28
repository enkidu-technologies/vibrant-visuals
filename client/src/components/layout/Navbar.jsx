import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Home, Info, Mail } from "lucide-react";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Home", path: "/", icon: Home },
  { name: "About", path: "/about", icon: Info },
  { name: "Contact", path: "/contact", icon: Mail },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <nav className="mx-auto flex min-h-16 max-w-7xl items-center justify-between rounded-2xl border border-white/80 bg-white/75 px-3 py-2 shadow-[0_8px_35px_rgba(32,33,59,0.09)] backdrop-blur-2xl sm:min-h-[4.5rem] sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <img src="/logo.png" alt="" className="size-9 shrink-0 rounded-xl object-contain sm:size-10" />
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-bold tracking-tight text-heading sm:text-base">Vibrant Visuals</span>
            <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-body sm:text-[10px] sm:tracking-[0.2em]">Media Pvt. Ltd.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ name, path }) => (
            <NavLink key={path} to={path} end={path === "/"} className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? "text-primary" : "text-body hover:text-primary"}`}>
              {name}
            </NavLink>
          ))}
        </div>

        <Link to="/contact" className="hidden items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 md:flex">
          Let&apos;s Talk <ArrowUpRight size={16} />
        </Link>
        <div className="text-right text-[10px] font-medium text-body md:hidden">Creativity · Ideas · Impact</div>
      </nav>

      <nav aria-label="Mobile navigation" className="mobile-bottom-nav fixed inset-x-3 bottom-3 z-50 mx-auto grid max-w-sm grid-cols-3 rounded-2xl border border-white/60 bg-white/75 p-2 shadow-[0_12px_40px_rgba(32,33,59,0.2)] backdrop-blur-2xl md:hidden">
        {navLinks.map(({ name, path, icon: Icon }) => (
          <NavLink key={path} to={path} end={path === "/"} className={({ isActive }) => `flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-semibold transition-colors ${isActive ? "bg-primary text-white shadow-md shadow-primary/20" : "text-body hover:bg-primary/5 hover:text-primary"}`}>
            <Icon size={19} strokeWidth={2.2} aria-hidden="true" />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>
    </motion.header>
  );
}
