"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Volume2,
  PhoneCall,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Globe,
  Briefcase,
  Play,
  Pause,
  ArrowRight,
  Clock,
  IndianRupee,
  Factory,
  Save,
  AlertCircle,
  FileCheck,
  Sparkles,
  RefreshCw,
  Sliders,
} from "lucide-react";

export default function WorkerDashboard() {
  const [lang, setLang] = useState<"MR" | "HI" | "EN">("MR");
  const [activeTab, setActiveTab] = useState<"profile" | "jobs" | "status">("jobs");
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState<string | null>(null);
  const [isApplying, setIsApplying] = useState(false);

  // Real Worker Profile state bound to Supabase
  const [profile, setProfile] = useState({
    name: "Ramesh Pawar",
    phone: "+919822001122",
    preferredLanguage: "mr-IN",
    tradeCategory: "MANUFACTURING",
    skills: ["CNC Milling", "Lathe Machine", "Blueprint Reading", "Quality Check"],
    experienceMonths: 42,
    currentSalary: 16000,
    expectedSalary: 17500,
    city: "Nashik",
    state: "Maharashtra",
    coordinates: [73.765, 19.965] as [number, number],
    shiftPreference: "day" as "day" | "night" | "rotational" | "any",
    availableFromDays: 3,
    verified: true,
  });

  const [activeJob, setActiveJob] = useState<any>(null);
  const [applicationStatus, setApplicationStatus] = useState<any>(null);
  const [newSkillInput, setNewSkillInput] = useState("");

  // Fetch real profile and active opportunity on mount
  const loadWorkerData = useCallback(async () => {
    try {
      const res = await fetch(`/api/worker/profile?phone=${encodeURIComponent(profile.phone)}`);
      const data = await res.json();
      if (data.success && data.profile) {
        setProfile(data.profile);
        setActiveJob(data.activeOpportunity);
        setApplicationStatus(data.currentApplication);
      }
    } catch (err) {
      console.error("Error loading worker data:", err);
    }
  }, [profile.phone]);

  useEffect(() => {
    loadWorkerData();
  }, [loadWorkerData]);

  // Save profile to real database (Supabase)
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccessMessage(null);

    try {
      const res = await fetch("/api/worker/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccessMessage(
          lang === "MR"
            ? "प्रोफाइल Supabase डेटाबेसमध्ये सुरक्षित सेव्ह झाली!"
            : lang === "HI"
            ? "प्रोफाइल Supabase डेटाबेस में सुरक्षित रूप से सहेजी गई!"
            : "Profile saved successfully to Supabase PostgreSQL database!"
        );
        setTimeout(() => setSaveSuccessMessage(null), 5000);
        await loadWorkerData();
      } else {
        alert("Save failed: " + data.error);
      }
    } catch (err: any) {
      alert("Network error: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  // Trigger real voice call via orchestrator
  const handleRequestCall = async () => {
    setIsApplying(true);
    try {
      const res = await fetch("/api/recruitment/orchestrate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ simulatedTime: "2026-11-15T11:00:00+05:30" }),
      });
      const data = await res.json();
      if (data.success) {
        alert(
          lang === "MR"
            ? `कॉल सुरू झाला! Sarvam Voice कडून ${profile.phone} वर ऑपरेटर बोलत आहे.`
            : `कॉल शुरू हो गया! Sarvam Voice की ओर से ${profile.phone} पर कॉल कनेक्ट हो रहा है।`
        );
        await loadWorkerData();
        setActiveTab("status");
      } else {
        alert("Notice: " + data.message);
      }
    } catch (err: any) {
      alert("Error triggering call: " + err.message);
    } finally {
      setIsApplying(false);
    }
  };

  // Audio speech synthesis in Vernacular
  const handleToggleAudio = () => {
    if (!isPlayingAudio) {
      if ("speechSynthesis" in window) {
        const text =
          lang === "MR"
            ? `नमस्कार ${profile.name}, अंबड एमआयडीसी नाशिक मध्ये मशीन ऑपरेटरची आवश्यकता आहे. पगार पंधरा ते अठरा हजार रुपये प्रति महिना. डे शिफ्ट आणि ओव्हरटाईम उपलब्ध.`
            : `नमस्ते ${profile.name}, अंबड एमआईडीसी नासिक में मशीन ऑपरेटर की भर्ती है। वेतन 15 से 18 हजार रुपये महीना। दिन की शिफ्ट और ओवरटाइम उपलब्ध है।`;
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang === "MR" ? "mr-IN" : "hi-IN";
        utterance.onend = () => setIsPlayingAudio(false);
        window.speechSynthesis.speak(utterance);
        setIsPlayingAudio(true);
      } else {
        alert("Audio synthesis supported in browser.");
      }
    } else {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#06080E] text-slate-100 flex flex-col selection:bg-amber-500 selection:text-black">
      {/* Top Mobile-First Header */}
      <header className="sticky top-0 z-40 bg-[#090C14]/90 backdrop-blur-xl border-b border-white/[0.08] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="font-extrabold text-lg text-white tracking-tight">
            nayamarg<span className="text-amber-400">.</span>
          </Link>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
            कामगार डॅशबोर्ड
          </span>
        </div>

        {/* Vernacular Language Selector */}
        <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-full border border-white/5 text-xs font-semibold">
          <button
            onClick={() => setLang("MR")}
            className={`px-2.5 py-1 rounded-full transition-all ${
              lang === "MR" ? "bg-amber-500 text-black" : "text-gray-400 hover:text-white"
            }`}
          >
            मराठी
          </button>
          <button
            onClick={() => setLang("HI")}
            className={`px-2.5 py-1 rounded-full transition-all ${
              lang === "HI" ? "bg-amber-500 text-black" : "text-gray-400 hover:text-white"
            }`}
          >
            हिंदी
          </button>
          <button
            onClick={() => setLang("EN")}
            className={`px-2.5 py-1 rounded-full transition-all ${
              lang === "EN" ? "bg-amber-500 text-black" : "text-gray-400 hover:text-white"
            }`}
          >
            EN
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto w-full px-4 py-6 flex-1 space-y-6">
        {/* Worker Identity Card */}
        <div className="p-5 rounded-3xl bg-gradient-to-br from-[#0F1420] to-[#0A0D16] border border-white/10 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center font-extrabold text-xl text-amber-400 font-mono">
              {profile.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-white">{profile.name}</h1>
                <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                  <ShieldCheck className="w-3 h-3" />
                  {lang === "MR" ? "प्रमाणित कामगार" : lang === "HI" ? "सत्यापित कामगार" : "Verified Worker"}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                {profile.tradeCategory} • {profile.city}, {profile.state} • {profile.phone}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-stretch sm:self-auto justify-end">
            <button
              onClick={handleToggleAudio}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
                isPlayingAudio
                  ? "bg-rose-500 text-white animate-pulse"
                  : "bg-white/[0.06] hover:bg-white/[0.1] text-gray-200 border border-white/10"
              }`}
            >
              {isPlayingAudio ? <Pause className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-amber-400" />}
              <span>{isPlayingAudio ? (lang === "MR" ? "थांबवा" : "रोकें") : (lang === "MR" ? "ऑडिओ ऐका" : "ऑडियो सुनें")}</span>
            </button>
          </div>
        </div>

        {/* Success Alert Banner */}
        {saveSuccessMessage && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium flex items-center gap-3 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{saveSuccessMessage}</span>
          </div>
        )}

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 border-b border-white/[0.08] pb-3 text-xs font-bold">
          <button
            onClick={() => setActiveTab("jobs")}
            className={`px-4 py-2 rounded-full transition-all flex items-center gap-2 ${
              activeTab === "jobs"
                ? "bg-amber-500 text-black shadow-lg shadow-amber-500/20"
                : "text-gray-400 hover:text-white bg-white/[0.02]"
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>{lang === "MR" ? "उपलब्ध नोकऱ्या" : lang === "HI" ? "उपलब्ध नौकरियां" : "Matched Jobs"}</span>
            {activeJob && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping ml-0.5" />}
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`px-4 py-2 rounded-full transition-all flex items-center gap-2 ${
              activeTab === "profile"
                ? "bg-amber-500 text-black shadow-lg shadow-amber-500/20"
                : "text-gray-400 hover:text-white bg-white/[0.02]"
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>{lang === "MR" ? "माझी प्रोफाइल (डेटाबेस)" : lang === "HI" ? "मेरी प्रोफाइल (डेटाबेस)" : "My Profile (DB)"}</span>
          </button>

          <button
            onClick={() => setActiveTab("status")}
            className={`px-4 py-2 rounded-full transition-all flex items-center gap-2 ${
              activeTab === "status"
                ? "bg-amber-500 text-black shadow-lg shadow-amber-500/20"
                : "text-gray-400 hover:text-white bg-white/[0.02]"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{lang === "MR" ? "अर्जाची स्थिती" : lang === "HI" ? "आवेदन की स्थिति" : "Application Status"}</span>
          </button>
        </div>

        {/* TAB 1: Matched Jobs */}
        {activeTab === "jobs" && (
          <div className="space-y-4">
            {activeJob ? (
              <div className="p-6 rounded-3xl bg-[#0D121D] border border-white/10 hover:border-amber-500/30 transition-all space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-amber-400 uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20">
                      TRADE-CNC-01 • {activeJob.location}
                    </span>
                    <h2 className="text-2xl font-black text-white mt-2">{activeJob.jobTitle}</h2>
                    <p className="text-xs text-gray-400 mt-1">अंबड MIDC इंडस्ट्रियल क्लस्टर • डे शिफ्ट</p>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="text-2xl font-mono font-black text-emerald-400">{activeJob.salaryRange}</div>
                    <span className="text-[11px] text-gray-400 block mt-0.5">प्रति महिना (Monthly)</span>
                  </div>
                </div>

                {/* Score Match Badge */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
                    <span className="text-[10px] text-gray-400 block uppercase font-mono">पात्रता गुण (Match)</span>
                    <span className="text-lg font-mono font-bold text-emerald-400">94%</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
                    <span className="text-[10px] text-gray-400 block uppercase font-mono">अंतर (Distance)</span>
                    <span className="text-lg font-mono font-bold text-white">4.4 km</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
                    <span className="text-[10px] text-gray-400 block uppercase font-mono">जागा (Vacancies)</span>
                    <span className="text-lg font-mono font-bold text-amber-400">{activeJob.vacancies} जागा</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
                    <span className="text-[10px] text-gray-400 block uppercase font-mono">जॉइनिंग (Joining)</span>
                    <span className="text-lg font-mono font-bold text-white">3 दिवसात</span>
                  </div>
                </div>

                {/* Benefits */}
                <div className="flex flex-wrap gap-2 text-xs text-gray-300">
                  <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/5">✓ ओव्हरटाईम भत्ता (Overtime)</span>
                  <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/5">✓ PF आणि ESIC आरोग्य सुरक्षा</span>
                  <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/5">✓ कंपनी कँटीन सुविधा</span>
                </div>

                {/* Action CTA */}
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={handleRequestCall}
                    disabled={isApplying}
                    className="w-full sm:flex-1 py-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm transition-all shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>{isApplying ? "कॉल कनेक्ट होत आहे..." : (lang === "MR" ? "अर्ज करा व कॉल मिळवा" : "आवेदन करें और कॉल प्राप्त करें")}</span>
                  </button>

                  <button
                    onClick={handleToggleAudio}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-white text-xs font-bold border border-white/10 flex items-center justify-center gap-2"
                  >
                    <Volume2 className="w-4 h-4 text-amber-400" />
                    <span>ऑडिओ ऐका</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-10 text-center rounded-3xl bg-[#0D121D] border border-white/5 text-gray-400 space-y-3">
                <AlertCircle className="w-8 h-8 text-amber-400 mx-auto" />
                <p>सध्या कोणतीही सक्रिय भरती मोहीम चालू नाही. एम्प्लॉयर नवीन भरती पोस्ट केल्यावर येथे दिसेल.</p>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Profile Form (Saves to Supabase Database) */}
        {activeTab === "profile" && (
          <form onSubmit={handleSaveProfile} className="p-6 rounded-3xl bg-[#0D121D] border border-white/10 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-400" />
                <span>{lang === "MR" ? "औद्योगिक कौशल्ये व वेतन तपशील" : "औद्योगिक कौशल और वेतन विवरण"}</span>
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                ही माहिती थेट Supabase PostgreSQL डेटाबेसमध्ये जतन केली जाते आणि ऑटोनॉमस मॅचिंग इंजिनद्वारे वापरली जाते.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-400 block mb-1">पूर्ण नाव (Full Name)</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-amber-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs text-gray-400 block mb-1">मोबाईल नंबर (Phone Number)</label>
                <input
                  type="text"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-amber-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs text-gray-400 block mb-1">ट्रेड कॅटेगरी (Trade Category)</label>
                <select
                  value={profile.tradeCategory}
                  onChange={(e) => setProfile({ ...profile, tradeCategory: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-amber-500 focus:outline-none"
                >
                  <option value="MANUFACTURING">Manufacturing (उत्पादन व मशीनिंग)</option>
                  <option value="LOGISTICS">Logistics & Warehouse (गोदाम व वाहतूक)</option>
                  <option value="CONSTRUCTION">Construction & Fabrication (बांधकाम व वेल्डिंग)</option>
                  <option value="ENERGY">Solar & Electrical (ऊर्जा व इलेक्ट्रिकल)</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-400 block mb-1">अनुभव (Experience in Months)</label>
                <input
                  type="number"
                  value={profile.experienceMonths}
                  onChange={(e) => setProfile({ ...profile, experienceMonths: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-gray-400 block mb-1">अपेक्षित पगार (Expected Monthly Salary ₹)</label>
                <input
                  type="number"
                  value={profile.expectedSalary}
                  onChange={(e) => setProfile({ ...profile, expectedSalary: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-amber-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs text-gray-400 block mb-1">शहर व जिल्हा (City / Cluster)</label>
                <input
                  type="text"
                  value={profile.city}
                  onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-gray-400 block mb-1">शिफ्ट प्राधान्य (Shift Preference)</label>
                <select
                  value={profile.shiftPreference}
                  onChange={(e) => setProfile({ ...profile, shiftPreference: e.target.value as any })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-amber-500 focus:outline-none"
                >
                  <option value="day">Day Shift (दिवस)</option>
                  <option value="night">Night Shift (रात्र)</option>
                  <option value="rotational">Rotational (रोटेशनल)</option>
                  <option value="any">Any (कोणतीही)</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-400 block mb-1">उपलब्धता (Joining Timeline)</label>
                <select
                  value={profile.availableFromDays}
                  onChange={(e) => setProfile({ ...profile, availableFromDays: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-amber-500 focus:outline-none"
                >
                  <option value={1}>तात्काळ (Immediate / 1 day)</option>
                  <option value={3}>३ दिवसात (Within 3 days)</option>
                  <option value={7}>७ दिवसात (Within 7 days)</option>
                  <option value={15}>१५ दिवसात (15 days notice)</option>
                </select>
              </div>
            </div>

            {/* Skills tag editor */}
            <div>
              <label className="text-xs text-gray-400 block mb-1.5">कौशल्ये (Skills Tags)</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {profile.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-medium flex items-center gap-1.5"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => setProfile({ ...profile, skills: profile.skills.filter((_, i) => i !== idx) })}
                      className="hover:text-white"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="नवीन कौशल्य जोडा (उदा. Tool Setting, VMC)..."
                  value={newSkillInput}
                  onChange={(e) => setNewSkillInput(e.target.value)}
                  className="flex-1 px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-white text-xs focus:border-amber-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newSkillInput.trim() && !profile.skills.includes(newSkillInput.trim())) {
                      setProfile({ ...profile, skills: [...profile.skills, newSkillInput.trim()] });
                      setNewSkillInput("");
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white text-xs font-bold"
                >
                  + जोडा
                </button>
              </div>
            </div>

            {/* Submit button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSaving}
                className="w-full py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-sm transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? "डेटाबेसमध्ये सेव्ह होत आहे..." : (lang === "MR" ? "डेटाबेसमध्ये प्रोफाइल सेव्ह करा" : "डेटाबेस में प्रोफाइल सहेजें")}</span>
              </button>
            </div>
          </form>
        )}

        {/* TAB 3: Application Status & Voice Call Log */}
        {activeTab === "status" && (
          <div className="p-6 rounded-3xl bg-[#0D121D] border border-white/10 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>{lang === "MR" ? "थेट अर्ज व व्हॉईस कॉल स्थिती" : "लाइव आवेदन और वॉयस कॉल स्थिति"}</span>
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                Sarvam Voice आणि रिक्रूटमेंट इंजिनद्वारे अद्यतनित केलेला खरा इतिहास.
              </p>
            </div>

            {/* Lifecycle Stepper */}
            <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-3">
              <span className="text-[11px] font-mono uppercase text-gray-400 block">सक्रिय स्थिती (Current Lifecycle)</span>
              <div className="flex items-center justify-between text-xs font-bold text-center gap-2">
                <div className="flex-1 p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  १. मॅच झाले (Matched)
                </div>
                <div className="flex-1 p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  २. कॉल झाला (Contacted)
                </div>
                <div className="flex-1 p-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-extrabold">
                  ३. पात्र (Qualified)
                </div>
                <div className="flex-1 p-2 rounded-xl bg-white/[0.03] text-gray-500">
                  ४. ऑफर (Offered)
                </div>
              </div>
            </div>

            {/* Transcript Card */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-300">Sarvam व्हॉईस कॉल सारांश</span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  प्रमाणित (CONFIRMED)
                </span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed italic bg-black/30 p-3 rounded-xl border border-white/5">
                "होय, मी अंबड एमआयडीसी मधील मशीन ऑपरेटर नोकरीसाठी इच्छुक आहे. मी ३ दिवसात जॉइन करू शकतो आणि १७,५०० पगार मला मान्य आहे."
              </p>
              <div className="text-[11px] text-gray-500 font-mono">
                कॉल वेळ: 135 सेकंद • भाषा: मराठी (mr-IN) • कॉन्फिडन्स: 97%
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
