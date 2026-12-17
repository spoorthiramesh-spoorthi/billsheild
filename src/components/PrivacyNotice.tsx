import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const PrivacyNotice: React.FC = () => {
  return (
    <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-sm text-teal-950 dark:border-teal-900/60 dark:bg-teal-950/30 dark:text-teal-100">
      <div className="flex items-start gap-3">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-semibold">Local-Only Prototype Privacy Reminder</p>
          <p className="text-xs leading-relaxed text-teal-900/90 dark:text-teal-200/90">
            Private by design: uploaded files are not transmitted to external servers in this prototype, and no information is shared or sold. Before uploading real hospital documents, please mask or remove unnecessary personal identifiers such as phone numbers, home addresses, or government IDs.
          </p>
        </div>
      </div>
    </div>
  );
};
