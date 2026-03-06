"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#fafaf8]/95 backdrop-blur-md border-b border-stone-200/60 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center group">
          {/* On orange (unscrolled): frosted pill wraps whole logo */}
          {/* On white (scrolled): plain logo */}
          <div className={`flex items-center gap-2 transition-all duration-300 ${
            scrolled
              ? "gap-2"
              : "bg-white/15 border border-white/30 rounded-full px-3 py-1.5 backdrop-blur-sm"
          }`}>
            <div className="group-hover:scale-105 transition-transform duration-200 shrink-0">
              {/* Compass: white on orange, orange on light */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="28" height="28">
                {scrolled ? (
                  <>
                    <circle cx="100" cy="100" r="72" fill="none" stroke="#f4671e" strokeWidth="12"/>
                    <polygon points="100,28 116,97 100,80 84,97"  fill="#f4671e"/>
                    <polygon points="100,172 84,103 100,120 116,103" fill="#f4d0bb"/>
                    <polygon points="28,100 97,84 80,100 97,116"  fill="#f4d0bb"/>
                    <polygon points="172,100 103,116 120,100 103,84" fill="#f4671e"/>
                    <circle cx="100" cy="100" r="8" fill="#f4671e"/>
                    <circle cx="100" cy="100" r="4" fill="white"/>
                  </>
                ) : (
                  <>
                    <circle cx="100" cy="100" r="72" fill="none" stroke="white" strokeWidth="12"/>
                    <polygon points="100,28 116,97 100,80 84,97"  fill="white"/>
                    <polygon points="100,172 84,103 100,120 116,103" fill="rgba(255,255,255,0.45)"/>
                    <polygon points="28,100 97,84 80,100 97,116"  fill="rgba(255,255,255,0.45)"/>
                    <polygon points="172,100 103,116 120,100 103,84" fill="white"/>
                    <circle cx="100" cy="100" r="8" fill="white"/>
                    <circle cx="100" cy="100" r="4" fill="#f4671e"/>
                  </>
                )}
              </svg>
            </div>
            <div className="flex items-center gap-0.5">
              <span className={`font-serif font-bold text-[1rem] tracking-tight ${scrolled ? "text-[#1a1a1a]" : "text-white"}`}>
                Paavam
              </span>
              <span className={`hidden sm:inline-block text-[10px] font-mono font-bold uppercase tracking-widest rounded-full px-2 py-0.5 leading-none ${
                scrolled
                  ? "text-orange-500 border border-orange-300"
                  : "bg-white text-orange-500"
              }`}>
                AI
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1 bg-stone-100/80 border border-stone-200/70 rounded-full px-1.5 py-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                pathname === link.href
                  ? "bg-white text-[#1a1a1a] shadow-sm"
                  : "text-stone-500 hover:text-[#1a1a1a]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/book-a-demo"
            className="px-4 py-2 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-px active:translate-y-0"
          >
            Book a demo
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-full hover:bg-stone-100 transition-colors"
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-5 bg-[#1a1a1a] transition-transform ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}/>
          <span className={`block h-0.5 w-5 bg-[#1a1a1a] transition-opacity ${mobileOpen ? "opacity-0" : ""}`}/>
          <span className={`block h-0.5 w-5 bg-[#1a1a1a] transition-transform ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}/>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-[#fafaf8]/98 backdrop-blur-md border-t border-stone-200/60 px-6 py-4 flex flex-col gap-1"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "bg-orange-50 text-orange-600"
                    : "text-stone-600 hover:bg-stone-100"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/book-a-demo"
              onClick={() => setMobileOpen(false)}
              className="mt-2 px-4 py-3 rounded-xl bg-orange-500 text-white text-sm font-semibold text-center"
            >
              Book a demo
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
