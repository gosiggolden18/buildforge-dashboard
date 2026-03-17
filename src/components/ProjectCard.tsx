import type { Project } from '../types';
import RingChart from './RingChart';
import StatusBadge from './StatusBadge';
import { relativeTime } from '../utils/format';

interface Props {
  project: Project;
  selected: boolean;
  onSelect: () => void;
}

export default function ProjectCard({ project, selected, onSelect }: Props) {
  const lastBuild = [...project.builds].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  )[0];

  return (
    <div
      onClick={onSelect}
      className={`
        relative cursor-pointer rounded-xl border p-4
        transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-black/20
        ${selected
          ? 'border-blue-500/60 bg-slate-800/80 shadow-lg shadow-blue-500/10'
          : 'border-slate-700/50 bg-slate-800/40 hover:border-slate-600'
        }
      `}
    >
      <div className="flex items-start gap-4">
        <RingChart builds={project.builds} />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white truncate" title={project.name}>
            {project.name}
          </h3>
          <div className="mt-2 space-y-1 text-xs text-slate-400">
            <p>Last: {relativeTime(project.lastRun)}</p>
            <p>Next: {relativeTime(project.nextRun)}</p>
          </div>
          {lastBuild && (
            <div className="mt-2">
              <StatusBadge result={lastBuild.result} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
