"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Smartphone,
  Mic,
  MapPin,
  CheckCircle2,
  Volume2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { TRANSLATIONS } from "@/lib/translations";

gsap.registerPlugin(ScrollTrigger);

export function WorkerExperience() {
  const { lang, setLang, speechLocale } = useLanguage();
  const t = TRANSLATIONS[lang].worker;
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".worker-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const jobs = [
    {
      id: "j1",
      title: lang === "HI" ? "मशीन ऑपरेटर" : lang === "MR" ? "मशीन ऑपरेटर" : "Machine Operator",
      company: "Precision Auto Components Ltd.",
      location: "Ambad MIDC, Nashik",
      distance: lang === "EN" ? "4.8 km away" : lang === "HI" ? "4.8 km दूर" : "4.8 km अंतरावर",
      salary: "₹15,000 – ₹18,000",
      shift: lang === "EN" ? "Day Shift" : "डे शिफ्ट",
      voiceSummary:
        lang === "MR"
          ? "अंबड एमआयडीसी नाशिक येथे मशीन ऑपरेटरची नोकरी उपलब्ध आहे. पगार 15 ते 18 हजार रुपये, डे शिफ्ट."
          : "नासिक अंबड एमआईडीसी में मशीन ऑपरेटर की नौकरी उपलब्ध है। वेतन 15 से 18 हजार रुपये, डे शिफ्ट।",
    },
    {
      id: "j2",
      title: lang === "HI" ? "क्वालिटी चेकर" : lang === "MR" ? "क्वालिटी चेकर" : "Quality Inspector",
      company: "Bosch Vendor Partner",
      location: "Satpur Industrial Zone",
      distance: lang === "EN" ? "7.2 km away" : lang === "HI" ? "7.2 km दूर" : "7.2 km अंतरावर",
      salary: "₹17,000 – ₹20,000",
      shift: lang === "EN" ? "Rotational" : "रोटेशनल शिफ्ट",
      voiceSummary:
        lang === "MR"
          ? "सातपूर औद्योगिक क्षेत्रात ऑटोमोटिव्ह क्वालिटी चेकरसाठी तात्काळ भरती. पगार 17 ते 20 हजार."
          : "सातपुर में ऑटोमोटिव पार्ट्स क्वालिटी चेकर के लिए तुरंत भर्ती। वेतन 17 से 20 हजार।",
    },
    {
      id: "j3",
      title: lang === "HI" ? "फोर्कलिफ्ट चालक" : lang === "MR" ? "फोर्कलिफ्ट चालक" : "Forklift Driver",
      company: "Mahindra Logistics Hub",
      location: "Igatpuri Logistics Park",
      distance: lang === "EN" ? "18.0 km away" : lang === "HI" ? "18.0 km दूर" : "18.0 km अंतरावर",
      salary: "₹18,500 – ₹22,000",
      shift: lang === "EN" ? "Day Shift" : "डे शिफ्ट",
      voiceSummary:
        lang === "MR"
          ? "महिंद्रा लॉजिस्टिक्स इगतपुरी येथे हेवी लायसन्स असलेल्या फोर्कलिफ्ट चालकांची आवश्यकता आहे."
          : "महिंद्रा लॉजिस्टिक्स में वैध हेवी लाइसेंस वाले फोर्कलिफ्ट चालकों की जरूरत। वेतन 18,500 से 22 हजार।",
    },
  ];

  const handleApply = (id: string) => {
    if (!appliedJobs.includes(id)) {
      setAppliedJobs([...appliedJobs, id]);
    }
  };

  const handlePlayVoice = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = speechLocale === "en-IN" ? "hi-IN" : speechLocale;
    utter.rate = 0.95;
    setIsPlayingAudio(true);
    utter.onend = () => setIsPlayingAudio(false);
    utter.onerror = () => setIsPlayingAudio(false);
    window.speechSynthesis.speak(utter);
  };

  return (
    <section
      ref={sectionRef}
      id="worker"
      className="py-20 px-4 md:px-8 max-w-7xl mx-auto border-t border-white/[0.06]"
    >
      {/* Header */}
      <div className="worker-reveal flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-white/[0.06] gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-3">
            <Smartphone className="w-3.5 h-3.5" />
            {t.badge}
          </div>
          <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight">
            {t.titlePrefix} <span className="font-serif-italic font-normal">{t.titleItalic}</span>
          </h2>
          <p className="text-gray-400 text-sm mt-1 max-w-2xl font-normal">{t.subtitle}</p>
        </div>

        {/* Language Selector synced with Global LanguageContext */}
        <div className="flex items-center gap-1.5 p-1 bg-white/[0.03] border border-white/5 rounded-full text-xs shrink-0">
          <button
            type="button"
            onClick={() => setLang("HI")}
            className={`px-3 py-1 rounded-full transition-all ${
              lang === "HI" ? "bg-white text-black font-semibold" : "text-gray-400 hover:text-white"
            }`}
          >
            हिंदी
          </button>
          <button
            type="button"
            onClick={() => setLang("MR")}
            className={`px-3 py-1 rounded-full transition-all ${
              lang === "MR" ? "bg-white text-black font-semibold" : "text-gray-400 hover:text-white"
            }`}
          >
            मराठी
          </button>
          <button
            type="button"
            onClick={() => setLang("EN")}
            className={`px-3 py-1 rounded-full transition-all ${
              lang === "EN" ? "bg-white text-black font-semibold" : "text-gray-400 hover:text-white"
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* Mobile Experience Frame */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Explanation Column (5 Cols) */}
        <div className="worker-reveal lg:col-span-5 space-y-6">
          <div className="p-6 rounded-[28px] bg-[#0A0C11] border border-white/[0.08] space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <Mic className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm">{t.voiceTitle}</h3>
                <span className="text-xs text-gray-400">{t.voiceSub}</span>
              </div>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed font-normal">{t.voiceDesc}</p>
          </div>

          <div className="p-6 rounded-[28px] bg-[#0A0C11] border border-white/[0.08] space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm">{t.trackerTitle}</h3>
                <span className="text-xs text-gray-400">{t.trackerSub}</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-2 text-xs">
              <div className="flex items-center gap-2.5 text-emerald-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>1. {lang === "MR" ? "प्रोफाइल पडताळलेले (Profile Verified)" : "प्रोफाइल सत्यापित (Profile Verified)"}</span>
              </div>
              <div className="flex items-center gap-2.5 text-emerald-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>2. {lang === "MR" ? "फोन कॉलद्वारे संवाद (Voice Contact Confirmed)" : "फोन पर बात पक्की (Voice Contact Confirmed)"}</span>
              </div>
              <div className="flex items-center gap-2.5 text-blue-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
                <span>3. {lang === "MR" ? "मुलाखत ठरली (Interview Scheduled)" : "इंटरव्यू तय (Interview Scheduled)"}</span>
              </div>
              <div className="flex items-center gap-2.5 text-gray-500 font-medium">
                <span className="w-2 h-2 rounded-full bg-gray-600" />
                <span>4. {lang === "MR" ? "जॉइनिंग निश्चित (Joining Confirmation)" : "जॉइनिंग पक्की (Joining Confirmation)"}</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/worker"
                className="w-full py-2.5 px-4 rounded-full bg-white text-black text-xs font-bold hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
              >
                <span>{t.openWorkerPortal}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Phone Mockup (7 Cols) */}
        <div className="worker-reveal lg:col-span-7 flex justify-center">
          <div className="w-full max-w-md rounded-[36px] bg-[#0B0D13] border-4 border-white/[0.08] shadow-2xl p-6 relative overflow-hidden">
            {/* Top Phone Header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-white text-base tracking-tight">
                  nayamarg<span className="text-emerald-400">.</span>
                </span>
                <span className="text-[10px] text-gray-400 font-mono bg-white/[0.05] px-2 py-0.5 rounded-full">
                  Nashik MIDC
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-[11px] font-semibold">{t.verifiedTag}</span>
              </div>
            </div>

            {/* Voice Prompt Pill */}
            <div className="p-3.5 rounded-2xl bg-emerald-500/[0.07] border border-emerald-500/20 mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handlePlayVoice(jobs[0].voiceSummary)}
                  aria-label="Play job voice summary"
                  className="w-8 h-8 rounded-full bg-emerald-500 text-black flex items-center justify-center shadow-lg active:scale-95"
                >
                  <Volume2 className={`w-4 h-4 ${isPlayingAudio ? "animate-bounce" : ""}`} />
                </button>
                <div className="text-xs">
                  <span className="font-bold text-white block">{t.listenTitle}</span>
                  <span className="text-[10px] text-gray-400">
                    {isPlayingAudio ? t.listenPlaying : t.listenIdle}
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 font-bold">{t.voiceTag}</span>
            </div>

            {/* Jobs Stream */}
            <div className="space-y-3">
              {jobs.map((job) => {
                const isApplied = appliedJobs.includes(job.id);
                return (
                  <div
                    key={job.id}
                    className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/15 transition-all"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="text-white font-bold text-sm">{job.title}</h4>
                        <span className="text-gray-400 text-xs">{job.company}</span>
                      </div>
                      <span className="text-[11px] font-bold text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded-full">
                        {job.salary}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-[11px] text-gray-400 mb-3">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-red-400" />
                        {job.location} ({job.distance})
                      </span>
                      <span>•</span>
                      <span>{job.shift}</span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/[0.04]">
                      <button
                        type="button"
                        onClick={() => handlePlayVoice(job.voiceSummary)}
                        className="text-xs text-gray-300 hover:text-white flex items-center gap-1 font-medium"
                      >
                        <Volume2 className="w-3 h-3 text-emerald-400" />
                        <span>{t.listenJob}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleApply(job.id)}
                        disabled={isApplied}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                          isApplied
                            ? "bg-emerald-500/20 text-emerald-300 cursor-default"
                            : "bg-white text-black hover:bg-gray-200 active:scale-95"
                        }`}
                      >
                        {isApplied ? t.applied : t.applyNow}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
