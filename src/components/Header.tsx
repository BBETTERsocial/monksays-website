"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/cn";

const links = [
  { label: "Home", href: "/" },
  ...siteConfig.nav,
] as const;

export function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState({ open: false, path: pathname });
  const open = menu.open && menu.path === pathname;
  const closeMenu = () => setMenu({ open: false, path: pathname });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 16);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setScrolled(window.scrollY > 16);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(href);

  const goToHero = (href: string) => {
    closeMenu();
    if (href === pathname || (href === "/" && pathname === "/")) {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <div
        className={cn(
          "site-nav-wrap",
          scrolled && "site-nav-wrap--scrolled",
          open && "site-nav-wrap--open",
        )}
      >
        <header className="site-pill">
          {/* Mobile brand chip */}
          <Link
            href="/"
            className="site-pill__brand sm:hidden"
            onClick={() => goToHero("/")}
            aria-label="Monksays home"
          >
            Monksays
          </Link>

          <nav className="site-pill__links" aria-label="Primary">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="site-pill__link"
                data-active={isActive(item.href)}
                onClick={() => goToHero(item.href)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="site-pill__end">
            <Link
              href="/contact"
              className="site-pill__cta"
              onClick={() => goToHero("/contact")}
            >
              Get a Quote
            </Link>

            <button
              type="button"
              className="site-pill__menu sm:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setMenu({ open: !open, path: pathname })}
            >
              <span className="site-pill__menu-icon" aria-hidden>
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </span>
            </button>
          </div>
        </header>
      </div>

      {/* Attractive mobile drawer */}
      <div
        id="mobile-menu"
        className={cn("mobile-drawer sm:hidden", open && "mobile-drawer--open")}
        aria-hidden={!open}
      >
        <div className="mobile-drawer__backdrop" onClick={closeMenu} />
        <div className="mobile-drawer__panel">
          <div className="mobile-drawer__head">
            <p className="mobile-drawer__eyebrow">Navigate</p>
            <p className="mobile-drawer__title">Monksays</p>
          </div>

          <nav className="mobile-drawer__nav" aria-label="Mobile">
            {links.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="mobile-drawer__link"
                data-active={isActive(item.href)}
                style={
                  {
                    "--nav-delay": `${80 + index * 45}ms`,
                  } as React.CSSProperties
                }
                onClick={() => goToHero(item.href)}
              >
                <span className="mobile-drawer__index" aria-hidden>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mobile-drawer__label">{item.label}</span>
                <ArrowRight className="mobile-drawer__arrow" aria-hidden />
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className="mobile-drawer__cta"
            style={{ "--nav-delay": "420ms" } as React.CSSProperties}
            onClick={() => goToHero("/contact")}
          >
            Get a Manufacturing Quote
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </>
  );
}

export const Header = SiteNav;
