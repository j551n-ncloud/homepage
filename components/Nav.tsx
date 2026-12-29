"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { content, type Lang } from "@/lib/content";

export default function Nav({ lang = "en", altHref }: { lang?: Lang; altHref?: string }) {
  // start from the real scroll position, a reload halfway down the page would otherwise show no shadow
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState("");
  const t = content[lang];
  // anchors point at the home page so they also work from the legal pages
  const home = lang === "de" ? "/de" : "/";

  useEffect(() => {
    const sections = altHref ? [] : Array.from(document.querySelectorAll("main section[id]"));
    const handler = () => {
      setScrolled(window.scrollY > 8);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const active = atEnd ? sections.at(-1) : sections.findLast(
        (el) => el.getBoundingClientRect().top <= Math.max(90, window.innerHeight * 0.3)
      );
      setSection(active ? "#" + active.id : "");
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler);
    return () => {
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, [altHref]);

  return (
    <>
      <a className="skip-link" href="#main">{t.nav.skip}</a>
      <nav className={`nav-wrap${scrolled ? " nav-scrolled" : ""}`} aria-label={lang === "de" ? "Hauptnavigation" : "Main"}>
        <Link className="nav-logo" href={home}>Johannes Nguyen</Link>
        <ul className="nav-links">
          <li className="nav-hide-sm"><a href={`${home}#about`}>{t.nav.about}</a></li>
          <li><a href={`${home}#projects`}>{t.nav.projects}</a></li>
          <li className="nav-hide-sm"><a href={`${home}#experience`}>{t.nav.experience}</a></li>
          <li><a href={`${home}#skills`}>{t.nav.skills}</a></li>
          <li><a href={`${home}#contact`}>{t.nav.contact}</a></li>
          <li><a className="nav-lang" href={altHref ?? t.langSwitch.href + section} hrefLang={lang === "de" ? "en" : "de"} aria-label={t.langSwitch.aria}>{t.langSwitch.label}</a></li>
        </ul>
      </nav>
    </>
  );
}
