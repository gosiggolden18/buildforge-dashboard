import type { Project } from '../types';
import BuildRow from './BuildRow';

export default function BuildHistory({ project }: { project: Project }) {
  const sorted = [...project.history].sort(
    (a, b) => new Date(b.BUILD_START).getTime() - new Date(a.BUILD_START).getTime()
  );

  return (
    <div className="col-span-full bg-slate-800/60 rounded-xl border border-slate-700/50 overflow-hidden animate-[fadeIn_0.3s_ease]">
      <div className="px-4 py-3 border-b border-slate-700/50">
        <h3 className="text-base font-semibold text-white">{project.name} — Build History ({sorted.length} builds)</h3>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {sorted.map((b) => (
          <BuildRow key={b.BUILD_ID} build={b} />
        ))}
      </div>
    </div>
  );
}
