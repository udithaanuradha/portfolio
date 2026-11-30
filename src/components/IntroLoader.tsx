"use client";

import Image from "next/image";
import { BookOpen, Code2, FolderOpen, GraduationCap, Mail, UserRound } from "lucide-react";
import type { CSSProperties } from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import styles from "./IntroLoader.module.css";

const sections = [
  { label: "About", description: "Background and focus", icon: UserRound },
  { label: "Skills", description: "Tools and technologies", icon: Code2 },
  { label: "Projects", description: "Builds and case studies", icon: FolderOpen },
  { label: "Education", description: "Academic background", icon: GraduationCap },
  { label: "Writing", description: "Articles and notes", icon: BookOpen },
  { label: "Contact", description: "Email and social links", icon: Mail },
];

let introPlayed = false;

export default function IntroLoader() {
  const [revealing, setRevealing] = useState(false);
  const introRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const intro = introRef.current;
    if (intro && (introPlayed || window.location.hash)) {
      intro.dataset.skipped = "true";
    }
  }, []);

  useEffect(() => {
    if (introRef.current?.dataset.skipped === "true") return;

    let minimumElapsed = false;
    let pageLoaded = document.readyState === "complete";

    function reveal() {
      introPlayed = true;
      setRevealing(true);
    }

    function revealIfReady() {
      if (minimumElapsed && pageLoaded) reveal();
    }

    function handleLoad() {
      pageLoaded = true;
      revealIfReady();
    }

    window.addEventListener("load", handleLoad, { once: true });
    const minimum = window.setTimeout(() => {
      minimumElapsed = true;
      revealIfReady();
    }, 1600);
    const maximum = window.setTimeout(reveal, 4500);

    return () => {
      window.removeEventListener("load", handleLoad);
      window.clearTimeout(minimum);
      window.clearTimeout(maximum);
    };
  }, []);

  return (
    <div ref={introRef} className={styles.intro} data-revealing={revealing} aria-hidden="true">
      <div className={styles.mark}>
        <div className={styles.stage}>
          <div className={styles.portrait}>
            <Image
              src={profile.photoUrl}
              alt=""
              fill
              sizes="(min-width: 768px) 17rem, 46vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <ul className={styles.cards}>
            {sections.map(({ label, description, icon: Icon }, index) => (
              <li key={label} className={styles.card} style={{ "--card-delay": `${150 + index * 85}ms` } as CSSProperties}>
                <Icon size={18} className={styles.icon} />
                <span>
                  <strong>{label}</strong>
                  <small>{description}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.loading}>
          <span className={styles.track}>
            <span className={styles.indicator} />
          </span>
          <span>Loading…</span>
        </div>
      </div>
    </div>
  );
}
