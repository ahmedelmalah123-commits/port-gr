"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Locale } from "@/lib/content";

type MobileMenuProps = {
  locale: Locale;
  galleryLabel: string;
  toolsLabel: string;
  workLabel: string;
  digitalLabel: string;
  aboutLabel: string;
  contactLabel: string;
  languageLabel: string;
  projectSlug?: string;
};

export function MobileMenu({ locale, galleryLabel, toolsLabel, workLabel, digitalLabel, aboutLabel, contactLabel, languageLabel, projectSlug }: MobileMenuProps) {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const root = locale === "ar" ? "/ar" : "";
  const otherLocale = locale === "ar" ? "en" : "ar";
  const languageHref = projectSlug
    ? (otherLocale === "ar" ? "/ar" : "") + "/work/" + projectSlug
    : otherLocale === "ar" ? "/ar" : "/";

  return (
    <details className="mobile-nav" ref={menuRef}>
      <summary aria-label={locale === "ar" ? "افتح القائمة" : "Open menu"}>
        <span></span><span></span>
      </summary>
      <nav
        aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) menuRef.current?.removeAttribute("open");
        }}
      >
        <Link href={root + "/#gallery"}>{galleryLabel}</Link>
        <Link href={root + "/#tools"}>{toolsLabel}</Link>
        <Link href={root + "/#work"}>{workLabel}</Link>
        <Link href={root + "/#digital"}>{digitalLabel}</Link>
        <Link href={root + "/#about"}>{aboutLabel}</Link>
        <Link href={root + "/#contact"}>{contactLabel}</Link>
        <Link className="locale-switch" href={languageHref} lang={otherLocale}>
          {languageLabel}<span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </details>
  );
}
