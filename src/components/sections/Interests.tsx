"use client";

import React from 'react';
import { useLanguage } from '@/components/LanguageContext';
import { Reveal } from '@/components/Reveal';
import { AstroCanvas, PsycheCanvas, MangaCanvas, AgriCanvas } from '@/components/canvas/CanvasAnimations';

export default function Interests() {
  const { t } = useLanguage();

  return (
    <section id="interests" className="scroll-mt-[72px] min-h-[calc(100vh-72px)] py-16 px-[5%] md:px-[9%] relative z-10 flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full">
        <Reveal className="text-center mb-14 flex flex-col items-center">
          <h2 className="font-display font-semibold text-4xl md:text-5xl text-white">
            {t("interests.title")}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {/* Card 1: Astrophysique */}
          <Reveal delay={0.1} className="h-full flex">
            <div className="group w-full h-full bg-slate-900/50 backdrop-blur-md rounded-3xl border border-slate-800/90 p-6 sm:p-7 hover:bg-slate-800/80 hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300 shadow-lg flex flex-col items-center">
              <div className="w-full h-36 mb-5 rounded-2xl bg-slate-950 flex items-center justify-center relative overflow-hidden border border-slate-800/60 shrink-0">
                <AstroCanvas />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-display group-hover:text-brand-400 transition-colors text-center h-12 flex items-center justify-center shrink-0">
                {t("interests.astrophysics.title")}
              </h3>
              <p className="text-slate-300/90 text-sm leading-relaxed text-center font-light flex-grow">
                {t("interests.astrophysics.text")}
              </p>
            </div>
          </Reveal>

          {/* Card 2: Psychologie humaine */}
          <Reveal delay={0.2} className="h-full flex">
            <div className="group w-full h-full bg-slate-900/50 backdrop-blur-md rounded-3xl border border-slate-800/90 p-6 sm:p-7 hover:bg-slate-800/80 hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300 shadow-lg flex flex-col items-center">
              <div className="w-full h-36 mb-5 rounded-2xl bg-slate-950 flex items-center justify-center relative overflow-hidden border border-slate-800/60 shrink-0">
                <PsycheCanvas />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-display group-hover:text-brand-400 transition-colors text-center h-12 flex items-center justify-center shrink-0">
                {t("interests.psyche.title")}
              </h3>
              <p className="text-slate-300/90 text-sm leading-relaxed text-center font-light flex-grow">
                {t("interests.psyche.text")}
              </p>
            </div>
          </Reveal>

          {/* Card 3: Mangas et animation */}
          <Reveal delay={0.3} className="h-full flex">
            <div className="group w-full h-full bg-slate-900/50 backdrop-blur-md rounded-3xl border border-slate-800/90 p-6 sm:p-7 hover:bg-slate-800/80 hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300 shadow-lg flex flex-col items-center">
              <div className="w-full h-36 mb-5 rounded-2xl bg-slate-950 flex items-center justify-center relative overflow-hidden border border-slate-800/60 shrink-0">
                <MangaCanvas />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-display group-hover:text-brand-400 transition-colors text-center h-12 flex items-center justify-center shrink-0">
                {t("interests.manga.title")}
              </h3>
              <p className="text-slate-300/90 text-sm leading-relaxed text-center font-light flex-grow">
                {t("interests.manga.text")}
              </p>
            </div>
          </Reveal>

          {/* Card 4: Agriculture écologique */}
          <Reveal delay={0.4} className="h-full flex">
            <div className="group w-full h-full bg-slate-900/50 backdrop-blur-md rounded-3xl border border-slate-800/90 p-6 sm:p-7 hover:bg-slate-800/80 hover:border-emerald-500/60 hover:-translate-y-1 transition-all duration-300 shadow-lg flex flex-col items-center">
              <div className="w-full h-36 mb-5 rounded-2xl bg-slate-950 flex items-center justify-center relative overflow-hidden border border-slate-800/60 shrink-0">
                <AgriCanvas />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-display group-hover:text-emerald-400 transition-colors text-center h-12 flex items-center justify-center shrink-0">
                {t("interests.agriculture.title")}
              </h3>
              <p className="text-slate-300/90 text-sm leading-relaxed text-center font-light mb-5 flex-grow">
                {t("interests.agriculture.text")}
              </p>
              <div className="mt-auto pt-1 flex justify-center w-full shrink-0">
                <a
                  href="https://kelimous.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600 hover:text-white hover:border-emerald-500 transition-all duration-300 shadow-lg shadow-emerald-950/40 hover:shadow-emerald-500/20 group/btn text-center"
                >
                  <span>{t("interests.agriculture.cta")}</span>
                  <i className="bx bx-right-arrow-alt text-lg shrink-0 group-hover/btn:translate-x-1 transition-transform"></i>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
