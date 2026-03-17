import { useState } from 'react';
import type { Build } from '../types';
import StatusBadge from './StatusBadge';
import { relativeTime, formatDuration } from '../utils/format';

export default function BuildRow({ build }: { build: Build }) {
  const [open, setOpen] = useState(false);
  const hasError = build.failedStep || build.error;

  return (
    <div className="border-b border-slate-700/50 last:border-0">
      <div
        className={`flex items-center gap-4 px-4 py-3 text-sm ${hasError ? 'cursor-pointer hover:bg-slate-700/30' : ''}`}
        onClick={() => hasError && setOpen(!open)}
      >
        <span className="font-mono text-slate-300 w-28 shrink-0">{build.tag}</span>
        <span className="text-slate-400 w-24 shrink-0">{relativeTime(build.timestamp)}</span>
        <StatusBadge result={build.result} />
        <span className="text-slate-400 ml-auto">{formatDuration(build.durationSeconds)}</span>
        {hasError && (
          <svg
            className={`w-4 h-4 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        )}
      </div>
      {open && hasError && (
        <div className="px-4 pb-3 ml-28 text-sm">
          {build.failedStep && (
            <p className="text-red-400">
              <span className="text-slate-500">Step:</span> {build.failedStep}
            </p>
          )}
          {build.error && (
            <pre className="mt-1 text-xs text-red-300/80 bg-red-950/30 rounded p-2 overflow-x-auto whitespace-pre-wrap">
              {build.error}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}
