"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Plus, Building2, ArrowRight, X, CheckCircle2, PhoneCall } from "lucide-react";
import { calculateVacancyCapacity } from "@nayamarg/domain";
import { useLanguage } from "@/lib/LanguageContext";
import { TRANSLATIONS } from "@/lib/translations";

gsap.registerPlugin(ScrollTrigger);

interface PipelineCandidate {
  id: string;
  name: string;
  role: string;
  stage: string;
  score: number;
  salary: string;
  distance: string;
  interview: string;
  experience: string;
  skills: string[];
  callSummary: string;
}

export function EmployerExperience() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].employer;
  const sectionRef = useRef<HTMLElement>(null);

  const [pipelineData] = useState({
    requiredVacancies: 10,
    filledVacancies: 6,
    qualifiedInterestedCount: 6,
    shortlistedCount: 3,
    interviewScheduledCount: 2,
    offerPendingCount: 2,
    targetCoverageFactor: 1.5,
  });

  calculateVacancyCapacity(pipelineData);

  const [activeTab, setActiveTab] = useState<"pipeline" | "vacancies">("pipeline");
  const [selectedCandidate, setSelectedCandidate] = useState<PipelineCandidate | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".employer-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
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

  const candidatesInPipeline: PipelineCandidate[] = [
    {
      id: "c1",
      name: "Ramesh Pawar",
      role: "Machine Operator",
      stage: "JOINED",
      score: 91,
      salary: "₹17,000/mo",
      distance: "4.8 km",
      interview: "Completed (Joined 10 Nov)",
      experience: "3.5 Years · Satpur MIDC",
      skills: ["CNC Milling", "Lathe", "Vernier Caliper"],
      callSummary: "Confirmed Marathi voice screening; agreed to day shift and ₹17,000/mo package.",
    },
    {
      id: "c2",
      name: "Amit Kulkarni",
      role: "Machine Operator",
      stage: "OFFER_PENDING",
      score: 88,
      salary: "₹17,500/mo",
      distance: "6.2 km",
      interview: "Offer sent • 23h to accept",
      experience: "4 Years · Ambad MIDC",
      skills: ["CNC Turning", "Blueprint Reading", "ISO QA"],
      callSummary: "Interview cleared with plant supervisor; offer letter sent via SMS & voice confirmation.",
    },
    {
      id: "c3",
      name: "Vikas Deshmukh",
      role: "Machine Operator",
      stage: "INTERVIEW_SCHEDULED",
      score: 85,
      salary: "₹16,500/mo",
      distance: "9.1 km",
      interview: "Tomorrow at 11:30 AM",
      experience: "2.5 Years · Sinnar Road",
      skills: ["VMC Operation", "Tool Setting", "Safety"],
      callSummary: "Verified own transport within 10 km radius; ready to join within 7 days.",
    },
    {
      id: "c4",
      name: "Sachin Borse",
      role: "Machine Operator",
      stage: "SHORTLISTED",
      score: 82,
      salary: "₹18,000/mo",
      distance: "12.0 km",
      interview: "Awaiting Employer Slot",
      experience: "3 Years · Panchavati",
      skills: ["Lathe Machine", "Drilling", "Inspection"],
      callSummary: "Hindi/Marathi screening complete; awaiting employer interview slot confirmation.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="employer"
      className="py-20 px-4 md:px-8 max-w-7xl mx-auto border-t border-white/[0.06]"
    >
      {/* Header */}
      <div className="employer-reveal flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-white/[0.06] gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-3">
            <Building2 className="w-3.5 h-3.5" />
            {t.badge}
          </div>
          <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight">
            {t.titlePrefix} <span className="font-serif-italic font-normal">{t.titleItalic}</span>
          </h2>
          <p className="text-gray-400 text-sm mt-1 max-w-2xl font-normal">{t.subtitle}</p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-white/[0.03] border border-white/5 rounded-full text-xs shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab("pipeline")}
            className={`px-4 py-1.5 rounded-full font-medium transition-all ${
              activeTab === "pipeline" ? "bg-white text-black font-semibold shadow" : "text-gray-400 hover:text-white"
            }`}
          >
            {t.tabPipeline}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("vacancies")}
            className={`px-4 py-1.5 rounded-full font-medium transition-all ${
              activeTab === "vacancies" ? "bg-white text-black font-semibold shadow" : "text-gray-400 hover:text-white"
            }`}
          >
            {t.tabSlots}
          </button>
        </div>
      </div>

      {/* Main Workspace Canvas */}
      <div className="employer-reveal rounded-[28px] bg-[#0A0C11] border border-white/[0.08] p-6 shadow-2xl">
        {/* Top Active Job Summary Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-white/[0.06] gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-mono font-bold border border-emerald-500/30">
                CAMPAIGN ACTIVE
              </span>
              <span className="text-xs text-gray-500 font-mono">Job ID: #HR-1001</span>
            </div>
            <h3 className="text-white font-bold text-lg">Machine Operator — Nashik Plant</h3>
            <span className="text-xs text-gray-400">
              ₹15,000–₹18,000/mo • Day Shift • 10 Vacancies • 25 km Search Radius
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2 rounded-2xl bg-white/[0.03] border border-white/5 text-right">
              <span className="text-[10px] text-gray-500 uppercase font-mono block">{t.filledLabel}</span>
              <span className="text-sm font-bold text-white font-mono">
                {pipelineData.filledVacancies} / {pipelineData.requiredVacancies}
              </span>
            </div>

            <Link
              href="/employer/jobs/new"
              className="px-4 py-2.5 rounded-full bg-white text-black text-xs font-bold hover:bg-gray-200 transition-all shadow active:scale-95 flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.createVacancy}</span>
            </Link>

            <Link
              href="/employer"
              className="px-4 py-2.5 rounded-full bg-white/[0.05] border border-white/10 text-white text-xs font-semibold hover:bg-white/10 transition-all flex items-center gap-1.5"
            >
              <span>{t.openPortal}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Tab 1: Stage-based Pipeline */}
        {activeTab === "pipeline" && (
          <div className="space-y-3">
            <div className="hidden md:grid grid-cols-12 text-[11px] font-mono text-gray-500 px-4 py-2 uppercase tracking-wider">
              <span className="col-span-4">{t.colCandidate}</span>
              <span className="col-span-3">{t.colSuitability}</span>
              <span className="col-span-3">{t.colStage}</span>
              <span className="col-span-2 text-right">{t.colAction}</span>
            </div>

            {candidatesInPipeline.map((c) => (
              <div
                key={c.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all text-xs"
              >
                <div className="md:col-span-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 font-bold flex items-center justify-center text-xs shrink-0">
                    {c.name.split(" ")[0][0]}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{c.name}</h4>
                    <span className="text-gray-400 text-[11px]">{c.role}</span>
                  </div>
                </div>

                <div className="md:col-span-3 flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-mono font-bold text-[11px]">
                    {c.score}% Match
                  </span>
                  <span className="text-gray-400 text-[11px] flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-red-400" />
                    {c.distance}
                  </span>
                </div>

                <div className="md:col-span-3">
                  <span
                    className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      c.stage === "JOINED"
                        ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                        : c.stage === "OFFER_PENDING"
                        ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                        : "bg-blue-500/15 text-blue-300 border border-blue-500/30"
                    }`}
                  >
                    {c.interview}
                  </span>
                </div>

                <div className="md:col-span-2 md:text-right">
                  <button
                    type="button"
                    onClick={() => setSelectedCandidate(c)}
                    className="px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white text-gray-200 hover:text-black text-xs font-semibold transition-all active:scale-95"
                  >
                    {t.viewProfile}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: 10 Vacancy Slots Representation */}
        {activeTab === "vacancies" && (
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((slot) => {
              const isFilled = slot <= 6;
              const isPending = slot === 7 || slot === 8;
              return (
                <div
                  key={slot}
                  className={`p-4 rounded-2xl border flex flex-col justify-between ${
                    isFilled
                      ? "bg-emerald-500/[0.04] border-emerald-500/20"
                      : isPending
                      ? "bg-amber-500/[0.04] border-amber-500/20"
                      : "bg-white/[0.02] border-dashed border-white/10"
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-mono text-gray-400">SLOT #{slot}</span>
                    <span
                      className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        isFilled
                          ? "bg-emerald-500/20 text-emerald-300"
                          : isPending
                          ? "bg-amber-500/20 text-amber-300"
                          : "text-gray-500"
                      }`}
                    >
                      {isFilled ? "FILLED" : isPending ? "RESERVED" : "OPEN"}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-white truncate">
                    {isFilled
                      ? `Worker Joined #${slot}`
                      : isPending
                      ? "Offer Pending"
                      : "Outreach in Progress"}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Candidate Profile Quick-View Modal */}
      {selectedCandidate && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCandidate(null)}
        >
          <div
            className="w-full max-w-md rounded-[28px] bg-[#0D0F14] border border-white/15 p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-white/[0.07] pb-4">
              <div>
                <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">
                  {selectedCandidate.score}% Match · {selectedCandidate.distance}
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">{selectedCandidate.name}</h3>
                <p className="text-xs text-gray-400">{selectedCandidate.experience}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCandidate(null)}
                aria-label="Close profile modal"
                className="w-8 h-8 rounded-full bg-white/[0.06] text-gray-400 hover:text-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex flex-wrap gap-1.5">
                {selectedCandidate.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-gray-200 font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <div className="p-3.5 rounded-2xl bg-emerald-500/[0.06] border border-emerald-500/20 text-gray-200 leading-relaxed flex items-start gap-2.5">
                <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{selectedCandidate.callSummary}</span>
              </div>
              <div className="flex items-center justify-between text-gray-400 font-mono pt-1">
                <span>Expected: {selectedCandidate.salary}</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {selectedCandidate.stage}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <Link
                href="/employer/candidates"
                className="flex-1 py-2.5 rounded-full bg-white text-black text-xs font-bold text-center hover:bg-gray-200 transition-all"
              >
                Manage in Employer Portal
              </Link>
              <button
                type="button"
                onClick={() => setSelectedCandidate(null)}
                className="px-4 py-2.5 rounded-full bg-white/[0.06] text-gray-300 text-xs font-semibold hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
