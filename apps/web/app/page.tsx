import { Wrench, Mail } from "lucide-react";

export default function MaintenancePage() {
  return (
    <main className="min-h-screen bg-[#050608] text-gray-100 flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[280px] bg-emerald-500/[0.08] blur-[140px] pointer-events-none rounded-full" />

      <div className="relative z-10 w-full max-w-xl text-center space-y-8">
        {/* Brand mark */}
        <div className="font-extrabold text-2xl tracking-tight text-white">
          nayamarg<span className="text-emerald-400">.</span>
        </div>

        {/* Card */}
        <div className="art-card p-8 sm:p-12 space-y-6 shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[11px] font-mono font-semibold text-amber-300">
            <Wrench className="w-3.5 h-3.5" />
            <span>SCHEDULED MAINTENANCE</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tight leading-[1.15]">
            Website is{" "}
            <span className="font-serif-italic font-normal text-white">under maintenance</span>
          </h1>

          <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
            We are currently upgrading NayaMarg. All services will be back online shortly. Thank you
            for your patience.
          </p>

          <div className="pt-2 flex justify-center">
            <a
              href="mailto:support@nayamarg.in"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-xs font-bold hover:bg-gray-200 transition-all"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>support@nayamarg.in</span>
            </a>
          </div>
        </div>

        <p className="text-[11px] font-mono text-gray-500">
          NayaMarg Technologies Pvt. Ltd. © 2026
        </p>
      </div>
    </main>
  );
}
