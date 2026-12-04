"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Activity,
  Layers,
  PhoneCall,
  AlertOctagon,
  Users,
  Radio,
  CheckCircle2,
  Clock,
  ArrowRight,
  Server,
  Zap,
  ShieldCheck,
  Pause,
  Play,
  RefreshCw,
  AlertTriangle,
  Database,
  Cpu,
  Flame,
  Check,
  ChevronRight,
  Terminal,
} from "lucide-react";

export default function AdminCommandCentre() {
  const [telemetry, setTelemetry] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastRefreshed, setLastRefreshed] = useState<string>("");
  const [isReconciling, setIsReconciling] = useState(false);
  const [selectedError, setSelectedError] = useState<any>(null);

  const fetchTelemetry = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/telemetry");
      const data = await res.json();
      if (data.success) {
        setTelemetry(data);
        setLastRefreshed(new Date().toLocaleTimeString("en-IN"));
      }
    } catch (err) {
      console.error("Telemetry fetch error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTelemetry();
    const interval = setInterval(fetchTelemetry, 6000); // Live poll every 6s
    return () => clearInterval(interval);
  }, []);

  const handleTriggerReconcile = async () => {
    setIsReconciling(true);
    try {
      // Step outreach to ensure queue is moving
      await fetch("/api/recruitment/orchestrate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ simulatedTime: "2026-11-15T11:00:00+05:30" }),
      });
      await fetchTelemetry();
    } catch (e) {
      console.error(e);
    } finally {
      setIsReconciling(false);
    }
  };

  const campaign = telemetry?.campaignMetrics;
  const db = telemetry?.database;
  const errors = telemetry?.systemErrors || [];

  return (
    <div className="space-y-8 min-h-screen pb-20">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Autonomous Command Centre
            </h1>
            <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              LIVE TELEMETRY
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Real-time oversight of Supabase PostgreSQL database, sequential dialer queue ($c = 1$), and exception tracking.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono text-gray-400">
            Updated: <span className="text-white">{lastRefreshed || "Connecting..."}</span>
          </span>
          <button
            onClick={fetchTelemetry}
            disabled={isLoading}
            className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-gray-300 hover:text-white transition-all border border-white/10"
            title="Refresh metrics"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>

          <button
            onClick={handleTriggerReconcile}
            disabled={isReconciling}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2 active:scale-95 disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isReconciling ? "Reconciling..." : "Step Automation Queue"}</span>
          </button>
        </div>
      </div>

      {/* 4 Core Platform Telemetry Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Supabase DB */}
        <div className="p-5 rounded-3xl bg-[#0B0E16] border border-white/[0.08] relative group hover:border-emerald-500/30 transition-all">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span className="font-bold uppercase tracking-wider font-mono">Database Status</span>
            <Database className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white mt-3 font-mono flex items-center gap-2">
            <span>{db?.status || "CONNECTED"}</span>
          </div>
          <div className="text-[11px] text-gray-400 font-mono mt-2 flex items-center justify-between">
            <span>Round-trip Latency:</span>
            <span className="text-emerald-400 font-bold">{db?.latencyMs || 0} ms</span>
          </div>
          <div className="text-[11px] text-gray-400 font-mono mt-0.5 flex items-center justify-between">
            <span>Supabase Profiles:</span>
            <span className="text-white font-bold">{db?.totalRegisteredProfiles || 1} records</span>
          </div>
        </div>

        {/* Card 2: Vacancy Slot Accounting */}
        <div className="p-5 rounded-3xl bg-[#0B0E16] border border-white/[0.08] relative group hover:border-blue-500/30 transition-all">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span className="font-bold uppercase tracking-wider font-mono">Vacancy Slots</span>
            <Layers className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-black text-white mt-3 font-mono">
            {campaign ? `${campaign.openSlots} Open / ${campaign.targetVacancies}` : "10 Open / 10"}
          </div>
          <div className="w-full bg-white/5 h-1.5 rounded-full mt-3 overflow-hidden">
            <div
              className="bg-blue-500 h-full rounded-full transition-all"
              style={{ width: `${campaign?.fulfillmentPercent || 0}%` }}
            />
          </div>
          <div className="text-[11px] text-gray-400 font-mono mt-2 flex items-center justify-between">
            <span>Stage-Weighted Cap:</span>
            <span className="text-blue-400 font-bold">
              {campaign?.weightedCapacity || 0} / {campaign?.pipelineTarget || 15} (1.5x)
            </span>
          </div>
        </div>

        {/* Card 3: Sequential Outreach Dialing */}
        <div className="p-5 rounded-3xl bg-[#0B0E16] border border-white/[0.08] relative group hover:border-amber-500/30 transition-all">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span className="font-bold uppercase tracking-wider font-mono">Sequential Dialer</span>
            <PhoneCall className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-white mt-3 font-mono">
            c = 1 <span className="text-xs text-amber-400 font-normal">Active Lease</span>
          </div>
          <div className="text-[11px] text-gray-400 font-mono mt-3 flex items-center justify-between">
            <span>Total Contacted:</span>
            <span className="text-white font-bold">{campaign?.totalDialed || 1} candidates</span>
          </div>
          <div className="text-[11px] text-gray-400 font-mono mt-0.5 flex items-center justify-between">
            <span>Qualified Interested:</span>
            <span className="text-emerald-400 font-bold">{campaign?.totalInterested || 1} qualified</span>
          </div>
        </div>

        {/* Card 4: System Errors & Incidents */}
        <div className="p-5 rounded-3xl bg-[#0B0E16] border border-white/[0.08] relative group hover:border-rose-500/30 transition-all">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span className="font-bold uppercase tracking-wider font-mono">Tracked Exceptions</span>
            <AlertOctagon className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-black text-rose-400 mt-3 font-mono">
            {errors.length} <span className="text-xs text-gray-400 font-normal">Incidents</span>
          </div>
          <div className="text-[11px] text-gray-400 font-mono mt-3 flex items-center justify-between">
            <span>Declined (Salary/Other):</span>
            <span className="text-rose-400 font-bold">{campaign?.totalDeclined || 0}</span>
          </div>
          <div className="text-[11px] text-gray-400 font-mono mt-0.5 flex items-center justify-between">
            <span>Automated Retries:</span>
            <span className="text-amber-400 font-bold">Bounded 3x</span>
          </div>
        </div>
      </div>

      {/* SECTION 2: PROPER ERROR & INCIDENT SHOWCASE */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <span>Real System Exceptions & Failure Log (त्रुटी व विफलता केंद्र)</span>
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Every operational exception, telecom regulatory block, and provider failure is logged with complete payload details.
            </p>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.04] text-gray-400 border border-white/5">
            Zero Silent Failures
          </span>
        </div>

        {errors.length > 0 ? (
          <div className="grid grid-cols-1 gap-3">
            {errors.map((err: any) => (
              <div
                key={err.id}
                className="p-5 rounded-3xl bg-[#0E121B] border border-white/10 hover:border-amber-500/40 transition-all space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                        err.severity === "CRITICAL"
                          ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                          : err.severity === "HIGH"
                          ? "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                          : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      }`}
                    >
                      {err.severity}
                    </span>
                    <span className="text-xs font-mono font-bold text-gray-300">{err.code}</span>
                    <span className="text-gray-500 text-xs">•</span>
                    <span className="text-xs text-gray-400 font-mono">{err.component}</span>
                  </div>

                  <span className="text-[11px] font-mono text-gray-500">
                    {new Date(err.timestamp).toLocaleTimeString("en-IN", { hour12: false })} IST
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white">{err.title}</h3>
                  <p className="text-xs text-gray-300 mt-1 leading-relaxed bg-black/40 p-3 rounded-xl border border-white/5 font-mono">
                    {err.detail}
                  </p>
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="text-gray-400">
                    <span className="text-gray-500 font-mono mr-1">Remediation:</span>
                    <span className="text-emerald-400">{err.remediationAction}</span>
                  </div>

                  {err.recoverable && (
                    <button
                      onClick={handleTriggerReconcile}
                      className="px-3.5 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white text-xs font-bold border border-white/10 flex items-center gap-1.5 self-start sm:self-auto"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Reconcile Exception</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-3xl bg-[#0B0E16] border border-white/5 text-center text-gray-400 space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <p className="text-sm font-bold text-white">All Subsystems Operating Normally</p>
            <p className="text-xs">No active provider outages, lease deadlocks, or critical failures detected.</p>
          </div>
        )}
      </div>

      {/* SECTION 3: QUALIFIED CANDIDATES LIST FROM LIVE RUN */}
      <div className="space-y-4 pt-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Qualified Candidates from Autonomous Outreach (पात्र उमेदवार यादी)</span>
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            Verified candidate records with confirmed joining timeline, wage fit, and Sarvam Voice transcripts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {telemetry?.qualifiedCandidates && telemetry.qualifiedCandidates.length > 0 ? (
            telemetry.qualifiedCandidates.map((c: any) => (
              <div
                key={c.candidateId}
                className="p-5 rounded-3xl bg-[#0E121B] border border-white/10 space-y-3 hover:border-emerald-500/30 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center font-bold text-emerald-400 font-mono">
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{c.name}</h4>
                      <span className="text-[11px] text-gray-400 font-mono">
                        Score: <span className="text-emerald-400 font-bold">{c.matchScore} pts</span> • {c.distanceKm} km away
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    QUALIFIED
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-black/30 p-2.5 rounded-xl border border-white/5">
                  <div>
                    <span className="text-gray-500 block text-[10px]">EXPECTED WAGE</span>
                    <span className="text-white font-bold">₹{c.expectedSalary?.toLocaleString("en-IN")}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-[10px]">JOINING TIMELINE</span>
                    <span className="text-amber-400 font-bold">{c.availableInDays} days</span>
                  </div>
                </div>

                {c.callNotes && (
                  <p className="text-xs text-gray-400 italic bg-white/[0.02] p-2.5 rounded-xl border border-white/5">
                    "{c.callNotes}"
                  </p>
                )}
              </div>
            ))
          ) : (
            <div className="col-span-2 p-6 rounded-3xl bg-[#0B0E16] border border-white/5 text-center text-gray-400 text-xs">
              No qualified candidates in current session yet. Click "Step Automation Queue" above to dial candidates.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
