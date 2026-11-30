"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, Mail, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { gmailComposeUrl, profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate mx-auto flex max-w-[120rem] items-center px-[clamp(1.5rem,2.35vw,3rem)] py-12 lg:min-h-[calc(100svh-7.75rem)] lg:py-16"
    >
      <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1fr)_min(31vw,36rem)] lg:gap-[5vw] lg:pr-[2.5vw]">
        <div className="flex min-w-0 flex-col gap-5 lg:gap-[clamp(1.25rem,1.8vw,2rem)]">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex w-fit items-center rounded-full border border-primary/35 bg-primary/10 px-3.5 py-1 text-sm font-medium text-primary xl:text-lg"
          >
            Hi there 👋
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-[clamp(2.5rem,5.1vw,6rem)] leading-[1.05] font-bold tracking-tight"
          >
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {profile.name}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-heading text-xl leading-tight font-medium text-muted lg:text-[clamp(1.5rem,2.1vw,2.375rem)]"
          >
            {profile.role} at the University of Moratuwa
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-[44rem] text-base leading-relaxed text-muted sm:text-lg xl:text-[clamp(1.125rem,1.33vw,1.5rem)]"
          >
            Currently seeking a software engineering internship where I can contribute to building and maintaining full-stack applications.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-3 pt-2 sm:gap-5 xl:pt-5"
          >
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center rounded-[0.9rem] bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:shadow-primary/40 sm:px-7 xl:min-h-[3.75rem] xl:px-10 xl:text-lg"
            >
              View my work
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-[0.9rem] border border-border bg-card/50 px-5 text-sm font-semibold transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary sm:px-7 xl:min-h-[3.75rem] xl:px-10 xl:text-lg"
            >
              <Download className="size-4 xl:size-5" />
              Resume
            </a>

            <div className="flex items-center gap-5 text-muted-foreground xl:ml-5 xl:gap-7">
              <a href={profile.socials.github} aria-label="GitHub" className="hover:text-primary transition-colors hover:scale-110">
                <FaGithub className="size-[22px] xl:size-6" />
              </a>
              <a href={profile.socials.linkedin} aria-label="LinkedIn" className="hover:text-primary transition-colors hover:scale-110">
                <FaLinkedin className="size-[22px] xl:size-6" />
              </a>
              <a href={gmailComposeUrl} target="_blank" rel="noopener noreferrer" aria-label="Compose email in Gmail (opens in a new tab)" className="hover:text-primary transition-colors hover:scale-110">
                <Mail className="size-[22px] xl:size-6" />
              </a>
            </div>
          </motion.div>

          <motion.a
            href="#about"
            aria-label="Scroll to about section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-2 flex w-fit items-center gap-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary lg:mt-6 xl:mt-9 xl:text-lg"
          >
            <ArrowDown size={16} />
            Discover more
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="group relative w-full max-w-[min(68vw,19rem)] justify-self-center lg:max-w-none"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -inset-4 rounded-full bg-linear-to-tr from-primary/25 to-accent/25 blur-3xl lg:-inset-9 lg:blur-[4.5rem]" />
          <div className="relative aspect-square w-full overflow-hidden rounded-full border-2 border-primary/25 bg-card shadow-2xl">
            <Image
              src={profile.photoUrl}
              alt={profile.name}
              fill
              sizes="(min-width: 1858px) 36rem, (min-width: 1024px) 31vw, (min-width: 448px) 19rem, 68vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              fetchPriority="high"
              loading="eager"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
