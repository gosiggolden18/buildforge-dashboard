import type { Build } from '../types';

const STATUS_COLORS = {
  pass: '#10b981',
  failed: '#ef4444',
  died: '#6b7280',
  cancelled: '#f59e0b',
};

interface Props {
  builds: Build[];
  size?: number;
}

export default function RingChart({ builds, size = 80 }: Props) {
  const total = builds.length;
  const counts = { pass: 0, failed: 0, died: 0, cancelled: 0 };
  builds.forEach((b) => counts[b.result]++);

  const r = 34;
  const circumference = 2 * Math.PI * r;
  let offset = 0;

  const arcs = (['pass', 'failed', 'died', 'cancelled'] as const)
    .filter((k) => counts[k] > 0)
    .map((status) => {
      const frac = counts[status] / total;
      const len = frac * circumference;
      const gap = total > 1 ? 2 : 0;
      const arc = (
        <circle
          key={status}
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={STATUS_COLORS[status]}
          strokeWidth="8"
          strokeDasharray={`${Math.max(len - gap, 0.5)} ${circumference}`}
          strokeDashoffset={-offset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      );
      offset += len;
      return arc;
    });

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="transform -rotate-90">
      <circle cx="50" cy="50" r={r} fill="none" stroke="#1e293b" strokeWidth="8" />
      {arcs}
      <g className="rotate-90 origin-center">
        <text x="50" y="46" textAnchor="middle" className="fill-white text-[14px] font-bold">
          {counts.pass}/{total}
        </text>
        <text x="50" y="60" textAnchor="middle" className="fill-slate-400 text-[9px]">
          pass
        </text>
      </g>
    </svg>
  );
}
