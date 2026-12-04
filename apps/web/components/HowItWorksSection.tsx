"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layers, MapPin, Mic, CalendarCheck, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { TRANSLATIONS } from "@/lib/translations";

gsap.registerPlugin(ScrollTrigger);

const STEP_ICONS = [Layers, MapPin, Mic, CalendarCheck, CheckCircle2];

export function HowItWorksSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].howItWorks;
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".process-card", {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="how-it-works"
      className="py-20 px-4 md:px-8 max-w-7xl mx-auto border-t border-white/[0.06]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-white/[0.06] gap-4">
        <div>
          <span className="text-[11px] uppercase font-mono tracking-widest text-emerald-400 font-semibold block mb-2">
            {t.eyebrow}
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight">
            {t.titlePrefix} <span className="font-serif-italic font-normal">{t.titleItalic}</span>
          </h2>
          <p className="text-gray-400 text-sm mt-1 max-w-2xl font-normal">{t.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {t.steps.map((st, idx) => {
          const Icon = STEP_ICONS[idx] || Layers;
          return (
            <div
              key={st.step}
              className="process-card p-6 rounded-[24px] bg-[#0A0C11] border border-white/[0.07] hover:border-white/20 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-gray-500 group-hover:text-emerald-400 transition-colors">
                    {st.step}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/[0.04] text-gray-300 group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-white font-bold text-sm mb-2">{st.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed font-normal">{st.desc}</p>
              </div>

              <div className="mt-6 pt-3 border-t border-white/[0.05]">
                <span className="text-[10px] font-mono text-gray-500 group-hover:text-gray-400">{st.tag}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
