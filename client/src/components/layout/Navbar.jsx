
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Menu, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 z-50 w-full px-4 pt-4 sm:px-6"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/70 bg-white/75 px-5 py-3 shadow-[0_8px_35px_rgba(32,33,59,0.07)] backdrop-blur-2xl sm:px-7">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
            <Sparkles size={21} />
          </span>
          <span className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-heading">
              Vibrant Visuals
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-body">
              Media Pvt. Ltd.
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-body hover:text-primary"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <Link
          to="/contact"
          className="hidden items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 md:flex"
        >
          Let's Talk <ArrowUpRight size={16} />
        </Link>

        <Sheet>
          <SheetTrigger className="flex size-10 items-center justify-center rounded-xl border border-border text-heading transition-colors hover:bg-primary/5 md:hidden">
            <Menu size={21} />
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] border-border bg-background">
            <SheetHeader className="text-left">
              <SheetTitle className="text-heading">Vibrant Visuals</SheetTitle>
              <SheetDescription>
                Creativity. Ideas. Impact.
              </SheetDescription>
            </SheetHeader>

            <div className="mt-10 flex flex-col gap-2">
              {navLinks.map((link) => (
                <SheetClose key={link.path} render={<NavLink
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-body hover:bg-primary/5 hover:text-primary"
                    }`
                  }
                />}>
                  {link.name}
                </SheetClose>
              ))}
              <SheetClose render={<Link
                to="/contact"
                className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white"
              />}>
                Let's Talk <ArrowUpRight size={16} />
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </motion.header>
  );
}
