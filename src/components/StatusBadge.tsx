import type { BuildStatus } from '../types';

const colors: Record<BuildStatus, { bg: string; text: string }> = {
  Built: { bg: 'bg-emerald-500/20', text: 'text-emerald-400' },
  Failed: { bg: 'bg-red-500/20', text: 'text-red-400' },
  Died: { bg: 'bg-gray-500/20', text: 'text-gray-400' },
  Cancelled: { bg: 'bg-amber-500/20', text: 'text-amber-400' },
};

export default function StatusBadge({ status }: { status: BuildStatus }) {
  const c = colors[status];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${c.bg} ${c.text}`}>
      {status}
    </span>
  );
}
