"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Check, Twitter, Linkedin, Instagram } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { TRANSLATIONS } from "@/lib/translations";

export function FooterSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].footer;
  const nav = TRANSLATIONS[lang].nav;
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer id="join" className="pt-20 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-20 border-b border-white/[0.06] gap-8">
        <div className="flex items-center gap-6">
          <div className="relative w-24 h-24 rounded-full border border-dashed border-white/20 flex items-center justify-center bg-white/[0.02] shadow-2xl">
            <span className="font-extrabold text-2xl text-white tracking-tighter">nm</span>
            <span className="absolute -top-1.5 px-2 py-0.5 rounded-full bg-emerald-500 text-black text-[9px] font-black uppercase tracking-wider">
              2.0
            </span>
          </div>

          <div className="text-xs text-gray-400">
            <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 block">
              {t.getInTouch}
            </span>
            <a href="mailto:support@nayamarg.in" className="text-white font-semibold text-sm hover:text-emerald-400 transition-colors">
              support@nayamarg.in
            </a>
            <span className="block text-gray-500 text-[11px] mt-0.5">Nashik · Pune · Mumbai Industrial Corridor</span>
          </div>
        </div>

        <div className="text-left md:text-right">
          <span className="text-xs font-mono text-gray-400 block mb-1">{t.letsStart}</span>
          <h2 className="text-4xl sm:text-5xl font-light text-white tracking-tight leading-tight">
            {t.joinPrefix} <span className="font-serif-italic font-normal text-white">{t.joinItalic}</span>
          </h2>

          <div className="mt-4 flex md:justify-end">
            <Link
              href="/employer/jobs/new"
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs hover:bg-gray-200 transition-all shadow-xl active:scale-95"
            >
              <span>{t.contactBtn}</span>
              <span className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center">
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Two Dark Cards */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-12">
        <div className="md:col-span-7 p-8 rounded-[28px] bg-[#0A0C11] border border-white/[0.08] flex flex-col justify-between">
          <div>
            <div className="font-extrabold text-2xl text-white tracking-tight mb-4">
              nayamarg<span className="text-emerald-400">.</span>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-md font-normal">{t.mission}</p>
          </div>

          <div className="pt-8 text-[11px] font-mono text-gray-500">{t.copyright}</div>
        </div>

        <div className="md:col-span-5 p-8 rounded-[28px] bg-[#0A0C11] border border-white/[0.08] flex flex-col justify-between">
          <div>
            <h4 className="text-xs uppercase font-mono tracking-wider text-gray-400 font-semibold mb-3">
              {t.explore}
            </h4>

            <div className="flex items-center gap-2 mb-6">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/5 hover:border-white/20 text-gray-300 hover:text-white flex items-center justify-center transition-all text-xs"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/5 hover:border-white/20 text-gray-300 hover:text-white flex items-center justify-center transition-all text-xs"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/5 hover:border-white/20 text-gray-300 hover:text-white flex items-center justify-center transition-all text-xs"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <span className="text-[11px] text-gray-400 font-medium block">{t.newsletterLabel}</span>
              <div className="relative flex items-center">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder={t.newsletterPlaceholder}
                  className="w-full px-4 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-white placeholder-gray-500 focus:outline-none focus:border-white/20 transition-all pr-10"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-1.5 w-7 h-7 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition-all active:scale-95"
                >
                  {subscribed ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Plus className="w-3.5 h-3.5" />}
                </button>
              </div>
              {subscribed && <p className="text-[11px] text-emerald-400 font-medium">{t.newsletterSuccess}</p>}
            </form>
          </div>

          <div className="pt-6 text-[10px] text-gray-500">
            By connecting, you agree to our{" "}
            <Link href="/worker/communication" className="underline text-gray-400 hover:text-white">
              Communication Terms &amp; TRAI DLT Policy
            </Link>
            .
          </div>
        </div>
      </div>

      {/* Bottom Center Pill Navigation Bar */}
      <div className="flex justify-center pt-6">
        <div className="inline-flex flex-wrap items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/5 text-[11px] text-gray-400">
          <Link href="/" className="px-3 py-1 rounded-full hover:text-white transition-colors">
            {nav.home}
          </Link>
          <span>•</span>
          <Link href="/employer" className="px-3 py-1 rounded-full hover:text-white transition-colors">
            {nav.employers}
          </Link>
          <span>•</span>
          <Link href="/worker" className="px-3 py-1 rounded-full hover:text-white transition-colors">
            {nav.findWork}
          </Link>
          <span>•</span>
          <Link href="/#how-it-works" className="px-3 py-1 rounded-full hover:text-white transition-colors">
            {nav.howItWorks}
          </Link>
          <span>•</span>
          <Link href="/admin" className="px-3 py-1 rounded-full hover:text-white transition-colors">
            {nav.adminPortal}
          </Link>
        </div>
      </div>
    </footer>
  );
}
