import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import "./sterling-gate-kinetic-navigation.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(CustomEase);
}

const EASE_POINTS = "0.65, 0.01, 0.05, 0.99";
const MENU_ID = "sterling-gate-menu";

export interface NavLink {
  label: string;
  href: string;
  target?: string;
}

export interface SterlingGateKineticNavigationProps {
  links?: NavLink[];
  brand?: string;
  brandInitials?: string;
  className?: string;
}

const DEFAULT_LINKS: NavLink[] = [
  { label: "About us", href: "#about" },
  { label: "Our work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Blog", href: "#blog" },
  { label: "Contact us", href: "#contact" },
];

export function SterlingGateKineticNavigation({
  links = DEFAULT_LINKS,
  brand = "Aditya Murthi",
  brandInitials = "AM",
  className,
}: SterlingGateKineticNavigationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const isOpenRef = useRef(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  isOpenRef.current = isMenuOpen;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // One-off setup: the custom ease and the open/close timeline. The timeline
  // is authored in the OPEN direction and reversed to close, so it is built
  // once instead of being rebuilt on every toggle.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    try {
      if (!gsap.parseEase("main")) {
        CustomEase.create("main", EASE_POINTS);
      }
    } catch (e) {
      console.warn("CustomEase failed to load, falling back to default.", e);
    }

    const ctx = gsap.context(() => {
      const navWrap = container.querySelector(".nav-overlay-wrapper");
      const menu = container.querySelector(".menu-content");
      const overlay = container.querySelector(".overlay");
      const bgPanels = container.querySelectorAll(".backdrop-layer");
      const menuLinks = container.querySelectorAll(".nav-link");

      const menuButton = container.querySelector(".nav-close-btn");
      const menuButtonTexts = menuButton
        ? menuButton.querySelectorAll("p")
        : null;
      const menuButtonIcon = menuButton
        ? menuButton.querySelector(".menu-button-icon")
        : null;

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "main", duration: 0.7 },
      });

      tl.fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1 }, 0)
        .fromTo(menu, { xPercent: 120 }, { xPercent: 0 }, 0)
        .fromTo(
          bgPanels,
          { xPercent: 101 },
          { xPercent: 0, stagger: 0.12, duration: 0.575 },
          0,
        )
        .fromTo(
          menuLinks,
          { autoAlpha: 0, yPercent: 140, rotate: 10 },
          { autoAlpha: 1, yPercent: 0, rotate: 0, stagger: 0.05 },
          0.35,
        )
        .fromTo(
          menuButtonTexts,
          { yPercent: 0 },
          { yPercent: -100, stagger: 0.2 },
          0,
        )
        .fromTo(menuButtonIcon, { rotate: 0 }, { rotate: 45 }, 0);

      // Hide the overlay once the close animation has finished.
      tl.eventCallback("onReverseComplete", () => {
        navWrap?.setAttribute("data-nav", "closed");
      });

      // Honour reduced-motion by collapsing the timeline to near-instant.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        tl.timeScale(50);
      }

      timelineRef.current = tl;
    }, container);

    return () => {
      ctx.revert();
      timelineRef.current = null;
    };
  }, []);

  // Keep the timeline in sync with the open state. Runs on mount and on every
  // toggle, so a remount never leaves the menu stuck in the wrong state.
  useEffect(() => {
    const tl = timelineRef.current;
    if (!tl) return;

    const navWrap = containerRef.current?.querySelector(
      ".nav-overlay-wrapper",
    );

    if (isOpenRef.current) {
      navWrap?.setAttribute("data-nav", "open");
      tl.play();
    } else if (tl.progress() > 0) {
      tl.reverse();
    }
  }, [isMenuOpen]);

  // Lock background scroll while the menu is open.
  useEffect(() => {
    if (!isMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div ref={containerRef} className={cn(className)}>
      <div className={cn("site-header-wrapper", isScrolled && "is-scrolled")}>
        <header className="header">
          <div className="container is--full">
            <nav className="nav-row">
              <a href="#home" aria-label="home" className="nav-logo-row">
                <span className="nav-logo-mark">{brandInitials}</span>
                <span className="nav-logo-name">{brand}</span>
              </a>
              <div className="nav-row__right">
                <button
                  type="button"
                  className="nav-close-btn"
                  onClick={toggleMenu}
                  aria-expanded={isMenuOpen}
                  aria-controls={MENU_ID}
                  aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                >
                  <div className="menu-button-text">
                    <p className="p-large">Menu</p>
                    <p className="p-large">Close</p>
                  </div>
                  <div className="icon-wrap">
                    <Plus className="menu-button-icon" strokeWidth={2.5} />
                  </div>
                </button>
              </div>
            </nav>
          </div>
        </header>
      </div>

      <section className="fullscreen-menu-container">
        <div id={MENU_ID} data-nav="closed" className="nav-overlay-wrapper">
          <div className="overlay" onClick={closeMenu} />
          <nav className="menu-content">
            <div className="menu-bg">
              <div className="backdrop-layer first" />
              <div className="backdrop-layer second" />
              <div className="backdrop-layer" />
            </div>

            <div className="menu-content-wrapper">
              <ul className="menu-list">
                {links.map((link) => (
                  <li key={link.label} className="menu-list-item">
                    <a
                      href={link.href}
                      className="nav-link"
                      target={link.target}
                      rel={link.target ? "noopener noreferrer" : undefined}
                      onClick={closeMenu}
                    >
                      <p className="nav-link-text">{link.label}</p>
                      <div className="nav-link-hover-bg" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </section>
    </div>
  );
}

export default SterlingGateKineticNavigation;
