"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, ArrowRight, Menu, X } from "lucide-react";
import { useLanguage, type AppLang } from "@/lib/LanguageContext";
import { TRANSLATIONS } from "@/lib/translations";

export function Navbar({
  activeTab = "all",
  onTabChange = () => {},
}: {
  activeTab?: "all" | "employer" | "worker";
  onTabChange?: (tab: "all" | "employer" | "worker") => void;
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { lang, setLang } = useLanguage();
  const t = TRANSLATIONS[lang].nav;
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSectionClick = (tab: "all" | "employer" | "worker", hash?: string) => {
    setMobileOpen(false);
    if (isHome) {
      onTabChange(tab);
      if (hash) {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center px-4 py-4 pointer-events-none">
      <nav className="pointer-events-auto flex items-center justify-between gap-3 px-6 py-3 rounded-full bg-[#0D0F14]/85 backdrop-blur-2xl border border-white/[0.08] shadow-2xl max-w-6xl w-full">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-1.5 group shrink-0">
          <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-gray-200 transition-colors">
            nayamarg<span className="text-emerald-400">.</span>
          </span>
        </Link>

        {/* Center Pill Nav Bar */}
        <div className="hidden lg:flex items-center gap-1 bg-white/[0.03] p-1 rounded-full border border-white/5 text-xs text-gray-400">
          {isHome ? (
            <button
              type="button"
              onClick={() => handleSectionClick("all")}
              className={`px-3.5 py-1.5 rounded-full transition-all ${
                activeTab === "all" ? "bg-white/10 text-white font-medium" : "hover:text-white"
              }`}
            >
              {t.home}
            </button>
          ) : (
            <Link
              href="/"
              className="px-3.5 py-1.5 rounded-full transition-all hover:text-white"
            >
              {t.home}
            </Link>
          )}

          <Link
            href="/employer"
            onClick={() => isHome && handleSectionClick("employer", "employer")}
            className={`px-3.5 py-1.5 rounded-full transition-all ${
              pathname.startsWith("/employer") || (isHome && activeTab === "employer")
                ? "bg-white/10 text-white font-medium"
                : "hover:text-white"
            }`}
          >
            {t.employers}
          </Link>

          <Link
            href="/worker"
            onClick={() => isHome && handleSectionClick("worker", "worker")}
            className={`px-3.5 py-1.5 rounded-full transition-all ${
              pathname.startsWith("/worker") || (isHome && activeTab === "worker")
                ? "bg-white/10 text-white font-medium"
                : "hover:text-white"
            }`}
          >
            {t.findWork}
          </Link>

          <Link
            href={isHome ? "#how-it-works" : "/#how-it-works"}
            className="px-3.5 py-1.5 rounded-full hover:text-white transition-all"
          >
            {t.howItWorks}
          </Link>

          <Link
            href="/admin"
            className={`px-3.5 py-1.5 rounded-full transition-all ${
              pathname.startsWith("/admin")
                ? "bg-white/10 text-white font-medium"
                : "hover:text-white"
            }`}
          >
            {t.adminPortal}
          </Link>
        </div>

        {/* Right CTA Links & Language Switcher */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Interactive Language Pill (EN / HI / MR) */}
          <div
            className="flex items-center gap-1 text-[11px] font-mono text-gray-400 bg-white/[0.04] p-1 rounded-full border border-white/10"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="w-3 h-3 text-emerald-400 ml-1.5 mr-0.5 hidden sm:block" />
            {(["EN", "HI", "MR"] as AppLang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`px-2 py-0.5 rounded-full transition-all font-semibold ${
                  lang === code
                    ? "bg-emerald-500 text-black font-bold shadow"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {code === "EN" ? "EN" : code === "HI" ? "हिं" : "म"}
              </button>
            ))}
          </div>

          <Link
            href="/login"
            className="hidden sm:inline-block text-xs font-medium text-gray-300 hover:text-white transition-colors px-2"
          >
            {t.signIn}
          </Link>

          <Link
            href="/employer/jobs/new"
            className="hidden sm:flex px-4 py-2 rounded-full bg-white text-black text-xs font-bold hover:bg-gray-200 transition-all shadow-lg active:scale-95 items-center gap-1.5"
          >
            <span>{t.hireTalent}</span>
            <ArrowRight className="w-3 h-3" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 text-white flex items-center justify-center hover:bg-white/10 transition-all"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden mt-2 w-full max-w-6xl rounded-3xl bg-[#0D0F14]/95 backdrop-blur-2xl border border-white/[0.08] p-4 shadow-2xl space-y-2">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="px-4 py-2.5 rounded-2xl bg-white/[0.04] text-white font-medium hover:bg-white/10"
            >
              {t.home}
            </Link>
            <Link
              href="/employer"
              onClick={() => setMobileOpen(false)}
              className="px-4 py-2.5 rounded-2xl bg-white/[0.04] text-white font-medium hover:bg-white/10"
            >
              {t.employers}
            </Link>
            <Link
              href="/worker"
              onClick={() => setMobileOpen(false)}
              className="px-4 py-2.5 rounded-2xl bg-white/[0.04] text-white font-medium hover:bg-white/10"
            >
              {t.findWork}
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="px-4 py-2.5 rounded-2xl bg-white/[0.04] text-white font-medium hover:bg-white/10"
            >
              {t.adminPortal}
            </Link>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-white/[0.06]">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 py-2.5 rounded-full border border-white/10 text-center text-xs font-semibold text-white hover:bg-white/[0.06]"
            >
              {t.signIn}
            </Link>
            <Link
              href="/employer/jobs/new"
              onClick={() => setMobileOpen(false)}
              className="flex-1 py-2.5 rounded-full bg-white text-black text-center text-xs font-bold hover:bg-gray-200"
            >
              {t.hireTalent}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
