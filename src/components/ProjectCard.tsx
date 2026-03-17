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
  const lastStatus = project.history.length > 0
    ? [...project.history].sort((a, b) => new Date(b.BUILD_START).getTime() - new Date(a.BUILD_START).getTime())[0].STATUS
    : null;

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
        <RingChart builds={project.history} />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white truncate text-sm" title={project.name}>
            {project.name}
          </h3>
          <div className="mt-2 space-y-1 text-xs text-slate-400">
            <p>Last: {project.schedule.LAST_RUN_TS ? relativeTime(project.schedule.LAST_RUN_TS) : '—'}</p>
            <p>Next: {project.schedule.NEXT_FIRED_TS ? relativeTime(project.schedule.NEXT_FIRED_TS) : '—'}</p>
          </div>
          {lastStatus && (
            <div className="mt-2">
              <StatusBadge status={lastStatus} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
