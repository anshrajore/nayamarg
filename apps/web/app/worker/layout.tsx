"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/LanguageContext";
import {
  LayoutDashboard,
  Search,
  FileText,
  CalendarCheck,
  Award,
  User,
  Files,
  PhoneCall,
  HelpCircle,
  Settings,
  Globe,
  LogOut,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

export default function WorkerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();

  const navItems = [
    { label: "Overview", labelHI: "मुख्य पृष्ठ", labelMR: "मुख्य पान", href: "/worker", icon: LayoutDashboard },
    { label: "Find jobs", labelHI: "नौकरियां खोजें", labelMR: "नोकऱ्या शोधा", href: "/worker/jobs", icon: Search },
    { label: "My applications", labelHI: "मेरे आवेदन", labelMR: "माझे अर्ज", href: "/worker/applications", icon: FileText, badge: "3" },
    { label: "Interviews", labelHI: "इंटरव्यू", labelMR: "मुलाखती", href: "/worker/interviews", icon: CalendarCheck, badge: "1" },
    { label: "Offers", labelHI: "ऑफर लेटर", labelMR: "ऑफर लेटर", href: "/worker/offers", icon: Award },
    { label: "Work profile", labelHI: "कार्य प्रोफ़ाइल", labelMR: "कामाचे प्रोफाइल", href: "/worker/onboarding", icon: User },
    { label: "Documents", labelHI: "दस्तावेज़", labelMR: "कागदपत्रे", href: "/worker/documents", icon: Files },
    { label: "Communication", labelHI: "कॉल सहमति", labelMR: "संवाद व संमती", href: "/worker/communication", icon: PhoneCall },
    { label: "Support", labelHI: "सहायता", labelMR: "मदत व तक्रार", href: "/worker/support", icon: HelpCircle },
    { label: "Settings", labelHI: "सेटिंग्स", labelMR: "सेटिंग्ज", href: "/worker/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#050608] text-slate-100 flex flex-col md:flex-row selection:bg-emerald-500 selection:text-black">
      {/* Desktop/Tablet Docked Sidebar */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-white/[0.08] bg-[#0A0C11]/95 p-5 flex flex-col justify-between shrink-0">
        <div>
          {/* Brand & Role Header */}
          <div className="flex items-center justify-between pb-5 border-b border-white/[0.06]">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                nayamarg<span className="text-emerald-400">.</span>
              </span>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                {lang === "EN" ? "Worker" : "कामगार"}
              </span>
            </Link>

            {/* Language Switcher */}
            <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-full border border-white/[0.08] text-[10px] font-bold">
              <button
                type="button"
                onClick={() => setLang("MR")}
                className={`px-2 py-0.5 rounded-full transition-all ${lang === "MR" ? "bg-emerald-500 text-black font-extrabold" : "text-gray-400 hover:text-white"}`}
              >
                म
              </button>
              <button
                type="button"
                onClick={() => setLang("HI")}
                className={`px-2 py-0.5 rounded-full transition-all ${lang === "HI" ? "bg-emerald-500 text-black font-extrabold" : "text-gray-400 hover:text-white"}`}
              >
                हिं
              </button>
              <button
                type="button"
                onClick={() => setLang("EN")}
                className={`px-2 py-0.5 rounded-full transition-all ${lang === "EN" ? "bg-emerald-500 text-black font-extrabold" : "text-gray-400 hover:text-white"}`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Worker Verified Profile Pill */}
          <div className="mt-4 p-3 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center font-bold text-emerald-400 text-xs shrink-0">
                RP
              </div>
              <div className="truncate text-left">
                <p className="text-xs font-semibold text-white truncate">Ramesh Pawar</p>
                <div className="flex items-center gap-1 text-[10px] text-emerald-400">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Verified · Nashik MIDC</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="mt-5 text-[10px] font-mono uppercase tracking-wider text-gray-500 font-semibold px-2">
            WORKSPACE
          </div>
          <nav className="mt-2 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? "bg-amber-500/15 text-amber-400 border border-amber-500/30 font-semibold shadow-sm"
                      : "text-gray-400 hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? "text-amber-400" : "text-gray-400"}`} />
                    <span>{lang === "MR" ? item.labelMR : lang === "HI" ? item.labelHI : item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full ${
                        isActive
                          ? "bg-amber-500 text-black"
                          : "bg-white/10 text-gray-300"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom shortcuts */}
        <div className="pt-4 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs text-gray-400">
          <Link href="/" className="hover:text-white transition-colors">
            Main Website
          </Link>
          <Link href="/login" className="flex items-center gap-1 hover:text-red-400 transition-colors">
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign out</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
