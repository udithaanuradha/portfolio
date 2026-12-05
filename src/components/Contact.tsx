"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { gmailComposeUrl, profile } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

const contactLinkClassName =
  "flex min-w-0 max-w-full items-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent sm:px-6";

export default function Contact() {
  const internshipStart = new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(profile.internshipStartDate));

  return (
    <section id="contact" className="section-container py-24">
      <SectionHeading eyebrow="Contact" title="Let's work together" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-8"
      >
        <p className="mb-6 max-w-lg text-muted">
          I&apos;m available for software engineering internships starting{" "}
          <time dateTime={profile.internshipStartDate}>{internshipStart}</time>.
        </p>
        <p className="mb-6 max-w-lg text-muted">
          Email is the fastest way to reach me.
          {/* Swap this section for a real form (e.g. Formspree, Web3Forms,
             or a Next.js Server Action + Resend) once you're ready — no
             database needed either way. */}
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href={gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Email ${profile.email} in Gmail (opens in a new tab)`}
            className={contactLinkClassName}
          >
            <Mail size={16} className="shrink-0" />
            <span className="min-w-0 [overflow-wrap:anywhere]">{profile.email}</span>
          </a>
          <a
            href={profile.socials.github}
            className={contactLinkClassName}
          >
            <FaGithub size={16} /> GitHub
          </a>
          <a
            href={profile.socials.linkedin}
            className={contactLinkClassName}
          >
            <FaLinkedin size={16} /> LinkedIn
          </a>
        </div>
      </motion.div>
    </section>
  );
}
