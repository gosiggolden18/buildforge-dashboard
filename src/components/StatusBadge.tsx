import type { BuildResult } from '../types';

const colors: Record<BuildResult, { bg: string; text: string }> = {
  pass: { bg: 'bg-emerald-500/20', text: 'text-emerald-400' },
  failed: { bg: 'bg-red-500/20', text: 'text-red-400' },
  died: { bg: 'bg-gray-500/20', text: 'text-gray-400' },
  cancelled: { bg: 'bg-amber-500/20', text: 'text-amber-400' },
};

const labels: Record<BuildResult, string> = {
  pass: 'Pass',
  failed: 'Failed',
  died: 'Died',
  cancelled: 'Cancelled',
};

export default function StatusBadge({ result }: { result: BuildResult }) {
  const c = colors[result];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${c.bg} ${c.text}`}>
      {labels[result]}
    </span>
  );
}
