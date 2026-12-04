"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import gsap from "gsap";
import {
  Building2,
  Users,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { useLanguage } from "@/lib/LanguageContext";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { lang } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);

  const initialRoleParam = searchParams.get("role");
  const initialRole: "employer" | "admin" | "worker" =
    initialRoleParam === "worker"
      ? "worker"
      : initialRoleParam === "admin" || initialRoleParam === "staff"
      ? "admin"
      : "employer";

  const [role, setRole] = useState<"employer" | "admin" | "worker">(initialRole);
  const [phone, setPhone] = useState("9823145670");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [otp, setOtp] = useState(["4", "8", "2", "1", "9", "0"]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setRole(initialRole);
  }, [initialRole]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".login-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, cardRef);
    return () => ctx.revert();
  }, []);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim().length < 10) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep("otp");
    }, 350);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (role === "employer") router.push("/employer");
      else if (role === "admin") router.push("/admin");
      else router.push("/worker");
    }, 450);
  };

  return (
    <div ref={cardRef} className="min-h-screen bg-[#050608] text-gray-100 flex flex-col justify-center items-center px-4 pt-28 pb-12 relative overflow-hidden">
      <Navbar />
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[520px] h-[260px] bg-emerald-500/[0.08] blur-[140px] pointer-events-none rounded-full" />

      <div className="w-full max-w-md space-y-6 relative z-10">
        <div className="login-reveal text-center space-y-2">
          <h1 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
            {lang === "HI" ? "अपने पोर्टल में" : lang === "MR" ? "तुमच्या पोर्टलमध्ये" : "Sign in to your"}{" "}
            <span className="font-serif-italic font-normal">
              {lang === "HI" ? "प्रवेश करें" : lang === "MR" ? "प्रवेश करा" : "Portal"}
            </span>
          </h1>
          <p className="text-xs text-gray-400">
            {lang === "HI"
              ? "नियोक्ता, एडमिन और कामगारों के लिए सुरक्षित OTP लॉगिन।"
              : lang === "MR"
              ? "नियोक्ता, अॅडमिन आणि कामगारांसाठी सुरक्षित OTP लॉगिन."
              : "Secure OTP access for employers, operations team, and verified workers."}
          </p>
        </div>

        <div className="login-reveal grid grid-cols-3 gap-1.5 p-1 rounded-full bg-white/[0.03] border border-white/10 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setRole("employer")}
            className={`py-2 rounded-full flex items-center justify-center gap-1.5 transition-all ${
              role === "employer"
                ? "bg-white text-black shadow font-bold"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Employer</span>
          </button>
          <button
            type="button"
            onClick={() => setRole("admin")}
            className={`py-2 rounded-full flex items-center justify-center gap-1.5 transition-all ${
              role === "admin"
                ? "bg-white text-black shadow font-bold"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Admin</span>
          </button>
          <button
            type="button"
            onClick={() => setRole("worker")}
            className={`py-2 rounded-full flex items-center justify-center gap-1.5 transition-all ${
              role === "worker"
                ? "bg-white text-black shadow font-bold"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Worker</span>
          </button>
        </div>

        <div className="login-reveal art-card p-6 sm:p-7 shadow-2xl space-y-5">
          {step === "phone" ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="text-xs text-gray-300 block mb-1.5 font-semibold">
                  Mobile Number (India)
                </label>
                <div className="flex items-center gap-2">
                  <div className="px-3.5 py-2.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-gray-400">
                    +91
                  </div>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter 10-digit mobile number"
                    className="flex-1 px-4 py-2.5 rounded-full bg-white/[0.04] border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <p className="text-[10px] text-gray-500 mt-2">
                  A 6-digit verification code will be sent via DLT-registered SMS.
                </p>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-full bg-white text-black text-xs font-bold hover:bg-gray-200 transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95"
              >
                {isLoading ? (
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Send Verification Code</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="text-center space-y-1">
                <span className="text-xs text-gray-400">
                  Code sent to <strong className="text-white font-mono">+91 {phone}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setStep("phone")}
                  className="text-[11px] text-emerald-400 hover:underline block mx-auto"
                >
                  Change number
                </button>
              </div>

              <div className="flex justify-center gap-2 my-4">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => {
                      const newOtp = [...otp];
                      newOtp[idx] = e.target.value;
                      setOtp(newOtp);
                    }}
                    className="w-10 h-12 rounded-2xl bg-white/[0.04] border border-white/10 text-center text-lg font-bold text-white font-mono focus:border-emerald-500 focus:outline-none"
                  />
                ))}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95"
              >
                {isLoading ? (
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verify OTP &amp; Enter {role.toUpperCase()}</span>
                  </>
                )}
              </button>
            </form>
          )}

          <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
            <Link href="/" className="text-gray-500 hover:text-gray-200 transition-colors">
              ← Public Website
            </Link>
            <div className="flex items-center gap-3 text-gray-400">
              <Link href="/employer" className="hover:text-white">Employer</Link>
              <Link href="/worker" className="hover:text-white">Worker</Link>
              <Link href="/admin" className="hover:text-white">Admin</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#050608]" />}>
      <LoginContent />
    </Suspense>
  );
}
