"use client";

import React, { useState, useRef, useSyncExternalStore } from 'react';
import { useLanguage } from '@/components/LanguageContext';
import { Reveal } from '@/components/Reveal';

function subscribe(callback: () => void) {
  window.addEventListener('resize', callback);
  return () => window.removeEventListener('resize', callback);
}

function getSnapshot() {
  return window.innerWidth >= 768;
}

function getServerSnapshot() {
  return true;
}

export default function Projects() {
  const { t } = useLanguage();
  const [pageIndex, setPageIndex] = useState(0);
  const isDesktop = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const projects = [
    {
      id: "p3",
      titleKey: "projects.p3.title",
      descKey: "projects.p3.desc",
      image: "/assets/projects/kesinonou.jpeg",
      link: "https://github.com/karuidesu/inheritage-management-api",
    },
    {
      id: "p2",
      titleKey: "projects.p2.title",
      descKey: "projects.p2.desc",
      image: "/assets/projects/agbale.jpeg",
      link: "https://github.com/karuidesu/library-management-api",
    },
    {
      id: "wiko",
      titleKey: "projects.wiko.title",
      descKey: "projects.wiko.desc",
      image: "/assets/projects/wiko.jpeg",
      link: "https://github.com/karuidesu/wiki-manager",
    },
    {
      id: "p1",
      titleKey: "projects.p1.title",
      descKey: "projects.p1.desc",
      image: "/assets/projects/backend-si.jpg",
      link: "https://github.com/karuidesu/School-SI-management",
    },
    {
      id: "p5",
      titleKey: "projects.p5.title",
      descKey: "projects.p5.desc",
      image: "/assets/projects/gestion-salles-epl.jpg",
      link: "https://github.com/karuidesu/gramsApi",
    },
  ];

  // Group projects into pages: 2 per page on desktop, 1 per page on mobile
  const pages = isDesktop
    ? [
      [projects[0], projects[1]],
      [projects[2], projects[3]],
      [projects[4]],
    ]
    : projects.map((p) => [p]);

  const totalPages = pages.length;
  const safePageIndex = Math.min(pageIndex, totalPages - 1);

  const handlePrev = () => {
    setPageIndex((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
  };

  const handleNext = () => {
    setPageIndex((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;
    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
  };

  return (
    <section id="projects" className="scroll-mt-[72px] py-16 px-[5%] md:px-[9%] relative z-10">
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <h2 className="font-display font-semibold text-4xl md:text-5xl text-white">
              {t("projects.title")}
            </h2>
          </div>
        </Reveal>

        {/* Carousel Container with Arrows on Left and Right */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Page précédente"
            className="absolute -left-3 sm:-left-5 md:-left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-slate-900/90 hover:bg-brand-600 text-slate-200 hover:text-white border border-slate-700/80 hover:border-brand-500 shadow-2xl backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer"
          >
            <i className="bx bx-chevron-left text-2xl sm:text-3xl transition-transform group-hover:-translate-x-0.5"></i>
          </button>

          {/* Slider Viewport */}
          <div
            className="overflow-hidden px-1 py-3 -my-3"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${safePageIndex * 100}%)`,
              }}
            >
              {pages.map((page, pageIdx) => (
                <div
                  key={pageIdx}
                  className={`w-full shrink-0 flex flex-col md:flex-row gap-6 md:gap-8 px-2 sm:px-3 ${page.length === 1 ? 'justify-center items-center' : 'items-stretch'
                    }`}
                >
                  {page.map((project) => (
                    <div
                      key={project.id}
                      className={`w-full ${page.length === 1 ? 'md:w-1/2 md:max-w-xl' : 'md:w-1/2'
                        } flex`}
                    >
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative w-full h-full rounded-3xl overflow-hidden bg-slate-900/50 backdrop-blur-md border border-slate-800/90 hover:border-brand-500/60 transition-all duration-300 p-5 sm:p-6 shadow-xl hover:shadow-2xl hover:shadow-brand-500/10 hover:-translate-y-1.5 flex flex-col cursor-pointer"
                      >
                        {/* Project Image - Clean, no circular badge */}
                        <div className="relative w-full h-56 sm:h-64 md:h-72 rounded-2xl overflow-hidden shadow-lg border border-slate-800/80 mb-5 bg-slate-950/60 group-hover:border-brand-500/40 transition-colors shrink-0">
                          <img
                            src={project.image}
                            alt={t(project.titleKey)}
                            className="w-full h-full object-cover rounded-2xl transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        </div>

                        {/* Content */}
                        <div className="flex flex-col flex-grow">
                          <h3 className="text-white font-display font-bold text-2xl sm:text-3xl mb-3 leading-snug group-hover:text-brand-300 transition-colors">
                            {t(project.titleKey)}
                          </h3>

                          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                            {t(project.descKey)}
                          </p>
                        </div>
                      </a>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Page suivante"
            className="absolute -right-3 sm:-right-5 md:-right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-slate-900/90 hover:bg-brand-600 text-slate-200 hover:text-white border border-slate-700/80 hover:border-brand-500 shadow-2xl backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer"
          >
            <i className="bx bx-chevron-right text-2xl sm:text-3xl transition-transform group-hover:translate-x-0.5"></i>
          </button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center items-center gap-2.5 mt-8">
          {pages.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setPageIndex(idx)}
              aria-label={`Aller à la page ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${safePageIndex === idx
                ? 'w-8 bg-brand-500 shadow-md shadow-brand-500/40'
                : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
