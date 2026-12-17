import React from 'react';
import { Check, Loader2 } from 'lucide-react';

export const PROCESSING_STEPS = [
  'Uploading document',
  'Reading bill',
  'Extracting line items',
  'Checking calculations',
  'Running forensic rules',
  'Preparing audit report',
];

interface ProcessingStepperProps {
  activeStepIndex: number;
  percent: number;
  infoMessage: string;
}

export const ProcessingStepper: React.FC<ProcessingStepperProps> = ({
  activeStepIndex,
  percent,
  infoMessage,
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Processing Document Locally
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Please wait while each step finishes in sequence.
          </p>
        </div>
        <span className="font-mono text-sm font-semibold text-sky-700 tabular-nums dark:text-sky-400">
          {percent}%
        </span>
      </div>

      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div
          className="h-full bg-sky-700 transition-all duration-300 dark:bg-sky-500"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ol className="mt-6 space-y-3">
        {PROCESSING_STEPS.map((label, idx) => {
          const isDone = idx < activeStepIndex;
          const isCurrent = idx === activeStepIndex;
          return (
            <li
              key={label}
              className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-sm ${
                isCurrent
                  ? 'border-sky-300 bg-sky-50/70 font-semibold text-slate-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-white'
                  : isDone
                    ? 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
                    : 'border-slate-200/70 bg-white text-slate-400 dark:border-slate-800/60 dark:bg-slate-900 dark:text-slate-500'
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${
                  isDone
                    ? 'bg-teal-600 text-white'
                    : isCurrent
                      ? 'bg-sky-700 text-white'
                      : 'border border-slate-300 text-slate-400 dark:border-slate-700'
                }`}
              >
                {isDone ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : isCurrent ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  idx + 1
                )}
              </span>
              <span>{label}</span>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
        {infoMessage}
      </div>
    </div>
  );
};
