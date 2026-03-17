import { useState } from 'react';
import type { Project } from '../types';
import ProjectCard from './ProjectCard';
import BuildHistory from './BuildHistory';

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = projects.find((p) => p.id === selectedId) ?? null;

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {projects.map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            selected={p.id === selectedId}
            onSelect={() => setSelectedId(p.id === selectedId ? null : p.id)}
          />
        ))}
      </div>
      {selected && (
        <div className="mt-4">
          <BuildHistory project={selected} />
        </div>
      )}
    </div>
  );
}
