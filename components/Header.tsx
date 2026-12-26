"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, quoteHref } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Next.js leaves the scroll position alone when the link is for the current
  // page, so go back to the top ourselves.
  const toTop = (href: string) => {
    if (pathname === href) window.scrollTo({ top: 0 });
  };
  const menuClick = (href: string) => {
    document.body.style.overflow = "";
    setOpen(false);
    toTop(href);
  };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) {
      closeButtonRef.current?.focus();
    } else if (wasOpen.current) {
      menuButtonRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  return (
    <>
      <header className="topbar">
        <div className="topbar__inner">
          <Link className="logo" href="/" aria-label="GritGrow home" onClick={() => toTop("/")}>
            Grit<span>Grow</span>
          </Link>
          <nav className="nav" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={() => toTop(link.href)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link className="btn" href={quoteHref}>
            Get a quote
          </Link>
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      <div
        className={`mobile-menu${open ? " is-open" : ""}`}
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
      >
        <button
          ref={closeButtonRef}
          className="menu-toggle close"
          type="button"
          onClick={() => setOpen(false)}
        >
          Close
        </button>
        <Link href="/" onClick={() => menuClick("/")}>
          Home
        </Link>
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => menuClick(link.href)}>
            {link.label}
          </Link>
        ))}
      </div>
    </>
  );
}
