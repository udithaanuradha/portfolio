"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { profile } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#articles", label: "Writing" },
  { href: "#experience", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur"
    >
      <nav className="mx-auto flex min-h-16 max-w-[120rem] items-center justify-between gap-4 px-[clamp(1.5rem,2.35vw,3rem)] lg:min-h-[4.5rem] xl:min-h-[5.5rem]">
        <a href="#top" className="font-heading text-xl font-semibold xl:text-2xl">
          {profile.name.split(" ")[0]}
          <span className="text-accent">.</span>
        </a>

        <ul className="hidden gap-5 text-sm text-muted md:flex lg:gap-8 xl:gap-10 xl:text-lg">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-foreground">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {/* Resume opens in a new tab so people don't lose their place on the page */}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-semibold transition-colors hover:border-accent hover:text-accent md:flex xl:px-5 xl:text-lg"
          >
            <Download size={14} /> Resume
          </a>

          <ThemeToggle />

          <button
            onClick={() => setOpen((v) => !v)}
            className="text-foreground md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.ul
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="section-container flex flex-col gap-4 border-t border-border pb-6 pt-4 text-sm text-muted md:hidden"
        >
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <Download size={14} /> Resume
            </a>
          </li>
        </motion.ul>
      )}
    </motion.header>
  );
}
