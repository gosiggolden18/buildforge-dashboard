import { useState, useMemo } from 'react';
import type { Project } from '../types';
import ProjectCard from './ProjectCard';
import BuildHistory from './BuildHistory';

/** Extract group code from selector name: last 3 alpha chars before the dash-number suffix */
function extractGroup(selectorName: string): string {
  // e.g. "SEL-p1-si-eccrs-01" → "crs"
  const parts = selectorName.split('-');
  if (parts.length < 2) return 'other';
  // Second-to-last part contains the group code at the end
  const body = parts[parts.length - 2]; // e.g. "eccrs"
  return body.slice(-3).toLowerCase() || 'other';
}

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeGroups, setActiveGroups] = useState<Set<string>>(new Set());

  const selected = projects.find((p) => p.id === selectedId) ?? null;

  // Extract unique groups
  const groups = useMemo(() => {
    const groupSet = new Set<string>();
    projects.forEach(p => groupSet.add(extractGroup(p.schedule.SELECTOR_NAME)));
    return [...groupSet].sort();
  }, [projects]);

  // Filter projects
  const filtered = useMemo(() => {
    if (activeGroups.size === 0) return projects;
    return projects.filter(p => activeGroups.has(extractGroup(p.schedule.SELECTOR_NAME)));
  }, [projects, activeGroups]);

  const toggleGroup = (group: string) => {
    setActiveGroups(prev => {
      const next = new Set(prev);
      if (next.has(group)) next.delete(group);
      else next.add(group);
      return next;
    });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-5rem)]">
      {/* Group filter */}
      {groups.length > 1 && (
        <div className="flex items-center gap-2 mb-4 flex-wrap shrink-0">
          <span className="text-xs text-slate-500 uppercase tracking-wide">Group:</span>
          <button
            onClick={() => setActiveGroups(new Set())}
            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
              activeGroups.size === 0
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                : 'bg-slate-700/40 text-slate-400 border border-slate-600/40 hover:border-slate-500'
            }`}
          >
            All
          </button>
          {groups.map(g => (
            <button
              key={g}
              onClick={() => toggleGroup(g)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium uppercase transition-colors ${
                activeGroups.has(g)
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                  : 'bg-slate-700/40 text-slate-400 border border-slate-600/40 hover:border-slate-500'
              }`}
            >
              {g}
            </button>
          ))}
          <span className="text-xs text-slate-500 ml-2">{filtered.length} projects</span>
        </div>
      )}

      {/* Scrollable grid */}
      <div className="overflow-y-auto flex-1 min-h-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
          {filtered.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              selected={p.id === selectedId}
              onSelect={() => setSelectedId(p.id === selectedId ? null : p.id)}
            />
          ))}
        </div>
      </div>

      {/* Bottom pane — always visible */}
      {selected && (
        <div className="shrink-0 mt-4">
          <BuildHistory project={selected} />
        </div>
      )}
    </div>
  );
}
