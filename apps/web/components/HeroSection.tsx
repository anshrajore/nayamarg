"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Sparkles,
  ShieldCheck,
  Layers,
  Volume2,
  Cpu,
  Wrench,
  Gauge,
  Truck,
  Activity,
  Boxes,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { TRANSLATIONS } from "@/lib/translations";

export function HeroSection({
  onSelectRole,
}: {
  onSelectRole: (role: "employer" | "worker") => void;
}) {
  const { lang, speechLocale } = useLanguage();
  const t = TRANSLATIONS[lang].hero;
  const [activeCardIndex, setActiveCardIndex] = useState(1);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".hero-card", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        delay: 0.25,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".trade-chip", {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.05,
        delay: 0.45,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const speakPreview = (e: React.MouseEvent, id: string, text: string) => {
    e.stopPropagation();
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = speechLocale === "en-IN" ? "hi-IN" : speechLocale;
    utter.rate = 0.95;
    setPlayingId(id);
    utter.onend = () => setPlayingId(null);
    utter.onerror = () => setPlayingId(null);
    window.speechSynthesis.speak(utter);
  };

  const campaigns = [
    {
      id: "camp_1",
      tradeCode: "TRADE-CNC-01",
      title: lang === "HI" ? "मशीन ऑपरेटर" : lang === "MR" ? "मशीन ऑपरेटर" : "Machine Operator",
      cluster: "Ambad MIDC, Nashik",
      icon: Cpu,
      vacancies: 10,
      filled: 6,
      salary: "₹15,000 – ₹18,000",
      description:
        lang === "HI"
          ? "सीएनसी मिलिंग और लेथ संचालन, सुरक्षा मानकों और डे शिफ्ट के साथ।"
          : lang === "MR"
          ? "सीएनसी मिलिंग व लेथ कामकाज, सुरक्षा नियम आणि डे शिफ्टसह."
          : "Lathe and CNC milling operations with safety compliance and verifiable shop-floor experience.",
      statusText: lang === "HI" ? "सक्रिय वॉइस आउटरीच" : lang === "MR" ? "सक्रिय व्हॉइस कॉलिंग" : "Active Voice Outreach",
      activeBadgeColor: "text-blue-400 bg-blue-500/10 border-blue-500/20",
      voiceLanguage: "Hindi & Marathi",
      audioPreview: "नासिक अंबड एमआईडीसी में मशीन ऑपरेटर की भर्ती। वेतन 15 से 18 हजार रुपये, डे शिफ्ट।",
    },
    {
      id: "camp_2",
      tradeCode: "TRADE-QA-02",
      title: lang === "HI" ? "क्वालिटी इंस्पेक्टर" : lang === "MR" ? "क्वालिटी इन्स्पेक्टर" : "Quality Inspector",
      cluster: "Chakan Industrial Zone, Pune",
      icon: Gauge,
      vacancies: 5,
      filled: 4,
      salary: "₹18,000 – ₹22,000",
      description:
        lang === "HI"
          ? "वर्नियर कैलीपर, माइक्रोमीटर और ISO 9001 ऑटोमोटिव पार्ट्स जांच।"
          : lang === "MR"
          ? "व्हर्नियर कॅलिपर, मायक्रोमीटर आणि ISO 9001 ऑटो पार्ट्स तपासणी."
          : "Vernier caliper, micrometre, and ISO 9001 automotive component dimensional testing.",
      statusText: lang === "HI" ? "पाइपलाइन तैयार (1.5x लक्ष्य)" : lang === "MR" ? "पाइपलाइन तयार (1.5x लक्ष्य)" : "Pipeline Ready (1.5x Target)",
      activeBadgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      voiceLanguage: "Marathi & English",
      audioPreview: "चाकण पुणे येथे क्वालिटी इन्स्पेक्टरची तात्काळ भरती. पगार 18 ते 22 हजार रुपये.",
    },
    {
      id: "camp_3",
      tradeCode: "TRADE-LOG-03",
      title: lang === "HI" ? "लॉजिस्टिक्स लीड" : lang === "MR" ? "लॉजिस्टिक्स लीड" : "Logistics Lead",
      cluster: "Bhiwandi Hub, Mumbai",
      icon: Boxes,
      vacancies: 8,
      filled: 5,
      salary: "₹20,000 – ₹24,000",
      description:
        lang === "HI"
          ? "वेयरहाउस प्रबंधन, इन्वेंटरी स्कैनिंग, टीम पर्यवेक्षण और डिस्पैच।"
          : lang === "MR"
          ? "वेअरहाऊस व्यवस्थापन, इन्व्हेंटरी स्कॅनिंग आणि डिस्पॅच सुपरव्हिजन."
          : "High-density warehouse management, inventory scanning, team supervision, and dispatch.",
      statusText: lang === "HI" ? "स्लॉट आरक्षण सक्रिय" : lang === "MR" ? "स्लॉट आरक्षण सक्रिय" : "Slot Reservations Active",
      activeBadgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
      voiceLanguage: "Hindi & English",
      audioPreview: "भिवंडी हब मुंबई में लॉजिस्टिक्स सुपरवाइजर की आवश्यकता। वेतन 20 से 24 हजार रुपये।",
    },
  ];

  const handlePrev = () => {
    setActiveCardIndex((prev) => (prev === 0 ? campaigns.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveCardIndex((prev) => (prev === campaigns.length - 1 ? 0 : prev + 1));
  };

  const industries = [
    { title: "Manufacturing & Machining", loc: "Nashik Hub", icon: Wrench, wage: "₹15k – ₹20k" },
    { title: "Automotive Component QA", loc: "Pune Cluster", icon: Gauge, wage: "₹18k – ₹24k" },
    { title: "Heavy Logistics & WMS", loc: "Bhiwandi Hub", icon: Truck, wage: "₹18k – ₹25k" },
    { title: "Industrial Fabrication", loc: "Surat Zone", icon: Cpu, wage: "₹16k – ₹22k" },
    { title: "Electrical Maintenance", loc: "Nagpur Plant", icon: Activity, wage: "₹17k – ₹23k" },
    { title: "Supply Chain Operations", loc: "Thane Corridor", icon: Boxes, wage: "₹19k – ₹26k" },
    { title: "Assembly & Packaging", loc: "Aurangabad", icon: Layers, wage: "₹14k – ₹18k" },
  ];

  return (
    <section ref={sectionRef} className="relative pt-36 pb-16 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Diffused emerald ambient glow */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[650px] h-[320px] bg-emerald-500/[0.08] blur-[150px] pointer-events-none rounded-full" />

      {/* Top Pill Capsule */}
      <div className="hero-stagger flex justify-center mb-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-[11px] font-medium text-gray-300">
          <Sparkles className="w-3 h-3 text-emerald-400" />
          <span>{t.badge}</span>
        </div>
      </div>

      {/* Headline with Cormorant Garamond italic serif */}
      <div className="text-center max-w-4xl mx-auto mb-16">
        <h1 className="hero-stagger text-5xl sm:text-6xl md:text-7xl font-light text-white tracking-tight leading-[1.12]">
          {t.titlePrefix} <span className="font-serif-italic font-normal text-white">{t.titleItalic1}</span>
          <br />
          <span className="font-serif-italic font-normal text-white">{t.titleItalic2}</span> {t.titleSuffix}
        </h1>
        <p className="hero-stagger mt-5 text-gray-400 text-sm sm:text-base max-w-xl mx-auto font-normal leading-relaxed">
          {t.subtitle}
        </p>

        {/* Dual Actions */}
        <div className="hero-stagger flex flex-wrap items-center justify-center gap-3.5 mt-8">
          <button
            type="button"
            onClick={() => onSelectRole("employer")}
            className="px-6 py-3 rounded-full bg-white text-black font-semibold text-xs tracking-wide hover:bg-gray-100 transition-all shadow-xl active:scale-95 flex items-center gap-2"
          >
            <span>{t.ctaEmployer}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onSelectRole("worker")}
            className="px-6 py-3 rounded-full bg-white/[0.05] border border-white/10 text-white font-medium text-xs hover:bg-white/[0.09] transition-all active:scale-95"
          >
            {t.ctaWorker}
          </button>
        </div>
      </div>

      {/* 3-Card Carousel */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-12 mb-24">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous card"
          className="absolute -left-2 sm:left-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 text-gray-300 hover:text-white hover:bg-white/15 flex items-center justify-center backdrop-blur-md transition-all active:scale-90"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next card"
          className="absolute -right-2 sm:right-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 text-gray-300 hover:text-white hover:bg-white/15 flex items-center justify-center backdrop-blur-md transition-all active:scale-90"
        >
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {campaigns.map((camp, idx) => {
            const isCenter = idx === activeCardIndex;
            const Icon = camp.icon;
            const isPlaying = playingId === camp.id;
            return (
              <div
                key={camp.id}
                onClick={() => setActiveCardIndex(idx)}
                className={`hero-card art-card p-6 flex flex-col justify-between cursor-pointer ${
                  isCenter ? "center-glow border-white/20 bg-[#0E1118]/85" : "opacity-85 hover:opacity-100"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <button
                        type="button"
                        onClick={(e) => speakPreview(e, camp.id, camp.audioPreview)}
                        aria-label={`Listen to ${camp.title} summary`}
                        title="Listen to job summary"
                        className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                          isPlaying
                            ? "bg-emerald-500 text-black animate-pulse"
                            : "bg-white/[0.05] text-emerald-400 hover:bg-emerald-500/20"
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 h-7 rounded-full bg-white/[0.05] flex items-center justify-center">
                        <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                      </span>
                    </div>

                    <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-white/[0.05] text-gray-300 border border-white/5">
                      {camp.tradeCode}
                    </span>
                  </div>

                  <div className="flex flex-col items-center text-center mt-5 mb-4">
                    <div className="w-16 h-16 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center mb-3 shadow-lg">
                      <Icon className="w-7 h-7 text-emerald-400" />
                    </div>

                    <h3 className="text-white font-bold text-base tracking-tight">{camp.title}</h3>
                    <span className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-red-400" />
                      {camp.cluster}
                    </span>
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border mt-2 ${camp.activeBadgeColor}`}
                    >
                      {camp.statusText}
                    </span>
                  </div>

                  <p className="text-gray-300 text-xs text-center leading-relaxed mb-6 font-normal">
                    &ldquo;{camp.description}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-gray-400">
                  <div className="text-center flex-1">
                    <span className="text-gray-500 block text-[9px] uppercase">{t.wageLabel}</span>
                    <span className="text-emerald-400 font-semibold">{camp.salary}</span>
                  </div>
                  <div className="text-center flex-1 border-x border-white/5">
                    <span className="text-gray-500 block text-[9px] uppercase">{t.vacanciesLabel}</span>
                    <span className="text-white font-semibold">
                      {camp.filled} / {camp.vacancies}
                    </span>
                  </div>
                  <div className="text-center flex-1">
                    <span className="text-gray-500 block text-[9px] uppercase">{t.langLabel}</span>
                    <span className="text-blue-400 font-semibold">{camp.voiceLanguage}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Horizontal Staggered Trade Categories */}
      <div className="mt-8 mb-20">
        <div className="text-center mb-6">
          <span className="text-[11px] uppercase font-mono tracking-widest text-gray-500 font-semibold">
            {t.tradesHeading}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
          {industries.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="trade-chip group relative rounded-2xl p-4 border border-white/[0.08] bg-[#0A0C11] hover:border-white/20 transition-all flex flex-col justify-between aspect-[4/5]"
              >
                <div>
                  <div className="w-8 h-8 rounded-xl bg-white/[0.04] text-gray-300 group-hover:text-emerald-400 flex items-center justify-center transition-colors mb-3">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-white font-bold text-xs leading-tight block mb-1">{item.title}</span>
                  <span className="text-gray-400 text-[10px] flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5 text-red-400" />
                    {item.loc}
                  </span>
                </div>

                <div className="pt-2 border-t border-white/[0.04]">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold block">{item.wage}</span>
                  <span className="text-[9px] text-gray-500">{t.verifiedDemand}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
