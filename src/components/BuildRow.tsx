import { useState } from 'react';
import type { BuildEntry } from '../types';
import StatusBadge from './StatusBadge';
import { relativeTime, formatDuration } from '../utils/format';

export default function BuildRow({ build }: { build: BuildEntry }) {
  const [open, setOpen] = useState(false);
  const hasError = build.FAILED_STEP_NAME || build.ERROR_MESSAGE;

  return (
    <div className="border-b border-slate-700/50 last:border-0">
      <div
        className={`flex items-center gap-4 px-4 py-3 text-sm ${hasError ? 'cursor-pointer hover:bg-slate-700/30' : ''}`}
        onClick={() => hasError && setOpen(!open)}
      >
        <span className="font-mono text-slate-300 w-48 shrink-0 truncate" title={build.BUILD_TAG}>{build.BUILD_TAG}</span>
        <span className="text-slate-400 w-48 shrink-0" title={new Date(build.BUILD_START).toLocaleString()}>
          {new Date(build.BUILD_START).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
          <span className="text-slate-500 ml-1">({relativeTime(build.BUILD_START)})</span>
        </span>
        <StatusBadge status={build.STATUS} />
        <span className="text-slate-400 ml-auto">{formatDuration(build.DURATION_SECONDS)}</span>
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
        <div className="px-4 pb-3 ml-48 text-sm">
          {build.FAILED_STEP_NAME && (
            <p className="text-red-400">
              <span className="text-slate-500">Step:</span> {build.FAILED_STEP_NAME}
            </p>
          )}
          {build.ERROR_MESSAGE && (
            <pre className="mt-1 text-xs text-red-300/80 bg-red-950/30 rounded p-2 overflow-x-auto whitespace-pre-wrap">
              {build.ERROR_MESSAGE}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}
