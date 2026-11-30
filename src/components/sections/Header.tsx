"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/LanguageContext';

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = ['home', 'about', 'skills', 'projects', 'volunteer', 'interests', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            setActiveSection(section);
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: "about", i18n: "nav.about" },
    { id: "skills", i18n: "nav.skills" },
    { id: "projects", i18n: "nav.projects" },
    { id: "volunteer", i18n: "nav.volunteer" },
    { id: "interests", i18n: "interests.label" },
    { id: "contact", i18n: "nav.contact" },
  ];

  // The active capsule highlight target: hovered item or currently active section (if not on hero)
  const currentHighlight = hoveredSection ?? (activeSection !== "home" ? activeSection : null);

  return (
    <header
      id="header"
      className={`fixed top-0 left-0 w-full h-[72px] px-[5%] md:px-[9%] transition-all duration-300 ease-in-out z-50 flex items-center justify-between ${
        scrolled || menuOpen
          ? 'bg-slate-950/95 backdrop-blur-md border-b border-slate-800 shadow-lg shadow-black/50'
          : 'bg-slate-950/70 backdrop-blur-md border-b border-slate-800/40'
      }`}
    >
      <Link href="/#home" className="logo font-display font-bold text-xl text-brand-600 tracking-wide">
        karuidesu.
      </Link>

      <nav
        id="navbar"
        onMouseLeave={() => setHoveredSection(null)}
        className={`${
          menuOpen ? 'flex flex-col absolute top-[72px] left-0 w-full bg-slate-950/98 p-6 border-b border-slate-800 shadow-xl' : 'hidden'
        } md:static md:flex md:flex-row md:bg-transparent md:p-0 md:border-none md:shadow-none gap-2 lg:gap-3 items-center`}
      >
        {navLinks.map((link) => {
          const isHighlighted = currentHighlight === link.id;
          const isActive = activeSection === link.id;

          return (
            <Link
              key={link.id}
              href={`/#${link.id}`}
              onClick={() => setMenuOpen(false)}
              onMouseEnter={() => setHoveredSection(link.id)}
              className={`text-sm md:text-[15px] font-medium transition-colors duration-200 relative px-3.5 py-1.5 rounded-full z-10 flex items-center justify-center ${
                isHighlighted || isActive
                  ? 'text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span className="relative z-10">{t(link.i18n)}</span>

              {/* Floating Magnetic Glass Capsule Pill */}
              {isHighlighted && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-brand-500/15 border border-brand-500/35 shadow-[0_0_20px_rgba(2,132,199,0.25)] backdrop-blur-sm -z-0"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}

              {/* Active Section Radiant Glow Underline & Light Dot */}
              {isActive && (
                <motion.div
                  layoutId="nav-active-accent"
                  className="absolute -bottom-1 left-3 right-3 h-[2px] bg-gradient-to-r from-brand-500/0 via-brand-400 to-brand-500/0 shadow-[0_0_10px_rgba(56,189,248,0.8)]"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                >
                  <span className="absolute -top-[2px] left-1/2 -translate-x-1/2 w-2 h-1.5 rounded-full bg-brand-300 blur-[1px] shadow-[0_0_8px_#38bdf8]" />
                </motion.div>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-4">
        <div id="langToggle" className="flex gap-1 bg-slate-800/50 p-1 rounded-full border border-slate-800">
          <button
            onClick={() => setLang("fr")}
            className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all ${
              lang === 'fr'
                ? 'bg-brand-600 text-white scale-105 shadow-[0_4px_6px_-1px_rgba(2,132,199,0.3)]'
                : 'text-slate-400 hover:text-brand-600'
            }`}
          >
            FR
          </button>
          <button
            onClick={() => setLang("en")}
            className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all ${
              lang === 'en'
                ? 'bg-brand-600 text-white scale-105 shadow-[0_4px_6px_-1px_rgba(2,132,199,0.3)]'
                : 'text-slate-400 hover:text-brand-600'
            }`}
          >
            EN
          </button>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-[5px] p-2" aria-label="Toggle menu">
          <span
            className={`block w-6 h-[2px] bg-brand-600 rounded-full transition-transform ${
              menuOpen ? 'rotate-45 translate-y-[7px]' : ''
            }`}
          ></span>
          <span className={`block w-6 h-[2px] bg-brand-600 rounded-full transition-opacity ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span
            className={`block w-6 h-[2px] bg-brand-600 rounded-full transition-transform ${
              menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
            }`}
          ></span>
        </button>
      </div>
    </header>
  );
}
