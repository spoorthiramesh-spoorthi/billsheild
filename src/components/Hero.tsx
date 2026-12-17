import React from 'react';
import { ArrowRight, PlayCircle, ShieldCheck, AlertTriangle, CheckCircle2, FileSpreadsheet } from 'lucide-react';

interface HeroProps {
  onAuditClick: () => void;
  onTryDemo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onAuditClick, onTryDemo }) => {
  return (
    <section className="relative overflow-hidden border-b border-[#E9DDE0] bg-[#FAF7F2] dark:border-[#3D202A] dark:bg-[#160C10]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Left column: Value proposition */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#800020] dark:text-[#F4A7BB]">
              Healthcare Billing Verification · Educational Prototype
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#5C1028] sm:text-5xl text-balance dark:text-[#F8E9ED] leading-[1.12]">
              Find Potential Errors Hidden in Your Hospital Bill
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#786B70] sm:text-lg dark:text-[#D5C5CA]">
              Upload a hospital bill and receive a clear, line-by-line forensic review of duplicate charges, calculation errors, unusual fees, and other items that may need clarification.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onAuditClick}
                className="inline-flex items-center gap-2 rounded-lg bg-[#5C1028] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#800020] whitespace-nowrap shrink-0"
              >
                <span>Audit My Bill</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onTryDemo}
                className="inline-flex items-center gap-2 rounded-lg border border-[#800020] bg-white px-5 py-3 text-sm font-semibold text-[#800020] transition-colors hover:bg-[#F8E9ED] dark:bg-[#221118] dark:text-[#F4A7BB] dark:hover:bg-[#3A1723] whitespace-nowrap shrink-0"
              >
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                <span>Try Demo Bill</span>
              </button>
            </div>

            <div className="mt-6 flex items-center gap-2.5 text-sm text-[#786B70] dark:text-[#B9A7AD]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#800020] dark:text-[#F4A7BB]" aria-hidden="true" />
              <span>Private by design. Your information is not shared or sold.</span>
            </div>
          </div>

          {/* Right column: Realistic Forensic Audit Preview */}
          <div className="flex items-center lg:col-span-6">
            <div className="w-full rounded-xl border border-[#E9DDE0] bg-white p-5 sm:p-6 shadow-xs dark:border-[#3D202A] dark:bg-[#221118]">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Sample Demonstration Preview · Fictional Data
                  </p>
                  <h2 className="mt-0.5 font-display text-base font-semibold text-slate-900 dark:text-white">
                    Forensic Review Summary
                  </h2>
                </div>
                <span className="text-xs font-medium text-teal-700 dark:text-teal-400 tabular-nums">
                  94% Extraction Confidence
                </span>
              </div>

              {/* 3 compact preview metrics */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Total Billed</p>
                  <p className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums dark:text-white">
                    ₹1,14,012
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Needs Review</p>
                  <p className="mt-1 font-mono text-base font-semibold text-amber-700 tabular-nums dark:text-amber-400">
                    ₹29,200
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Flagged Items</p>
                  <p className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums dark:text-white">
                    9 Findings
                  </p>
                </div>
              </div>

              {/* Preview finding rows */}
              <div className="mt-4 space-y-2.5">
                <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-red-700 dark:text-red-400 font-semibold">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>High priority · Exact Duplicate</span>
                    </div>
                    <p className="mt-0.5 truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                      Complete Blood Count (CBC) billed twice on 11 Nov
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums shrink-0 dark:text-white">
                    ₹1,200
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-red-700 dark:text-red-400 font-semibold">
                      <FileSpreadsheet className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>High priority · Arithmetic Mismatch</span>
                    </div>
                    <p className="mt-0.5 truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                      Surgical Consumable Kit (3 × ₹1,450 ≠ ₹5,850)
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums shrink-0 dark:text-white">
                    ₹1,500
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-amber-700 dark:text-amber-400 font-semibold">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Medium priority · Package Overlap</span>
                    </div>
                    <p className="mt-0.5 truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                      OT Sterile Drape &amp; Anesthesia billed separately
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums shrink-0 dark:text-white">
                    ₹7,700
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Deterministic formula checks · Transparent evidence</span>
                <button
                  type="button"
                  onClick={onTryDemo}
                  className="font-semibold text-sky-700 hover:underline dark:text-sky-400"
                >
                  Inspect interactive demo →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column demonstration capability strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900/60">
            <p className="text-xs text-slate-500 dark:text-slate-400">Rule Engine Scope (Demo)</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
              10+ audit checks
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900/60">
            <p className="text-xs text-slate-500 dark:text-slate-400">Granularity</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
              Line-by-line analysis
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900/60">
            <p className="text-xs text-slate-500 dark:text-slate-400">Upload Formats</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
              PDF, JPG and PNG support
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900/60">
            <p className="text-xs text-slate-500 dark:text-slate-400">Clarity Standard</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
              Results explained in plain language
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
