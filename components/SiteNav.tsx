"use client";
import { useEffect, useState } from "react";
import type Lenis from "lenis";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
];

export function scrollToId(selector: string) {
  const el = document.querySelector(selector);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (lenis) {
    lenis.scrollTo(el as HTMLElement, { offset: -64 });
  } else {
    (el as HTMLElement).scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => scrollToId(href));
  };

  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#top" onClick={go("#top")}>
            <b>
              BDR <em>Automotive</em>
            </b>
            <span>Independent Auto Repair · Holliston</span>
          </a>
          <span className="demo-badge">
            Custom Preview
            <span className="demo-badge-more">
              {" "}
              built for BDR Automotive
            </span>
          </span>
          <nav className="desktop-nav" aria-label="Sections">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={go(l.href)}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a className="btn btn-amber btn-sm" href="tel:+15084294720">
              Call (508) 429-4720
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
        <nav
          className={`mobile-nav${open ? " open" : ""}`}
          aria-label="Sections"
        >
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={go(l.href)}>
              {l.label}
            </a>
          ))}
          <a href="tel:+15084294720">Call (508) 429-4720</a>
        </nav>
      </header>
    </>
  );
}
