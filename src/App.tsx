import { useEffect, useState, useCallback } from 'react';
import type { Project, ProjectHistory, ProjectSchedule } from './types';
import { normalizeBuildStatus } from './types';
import ProjectGrid from './components/ProjectGrid';

export default function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [schedRes, histRes] = await Promise.all([
        fetch('/data/project_schedules.json'),
        fetch('/data/project_history.json'),
      ]);
      const schedules: ProjectSchedule[] = await schedRes.json();
      const histories: ProjectHistory[] = await histRes.json();

      const histMap = new Map(histories.map(h => [h.project_id, h]));

      const merged: Project[] = schedules.map(s => ({
        id: s.PROJECT_ID,
        name: s.PROJECT_NAME,
        schedule: s,
        history: (histMap.get(s.PROJECT_ID)?.history ?? []).map(h => ({
          ...h,
          STATUS: normalizeBuildStatus(h.STATUS),
        })),
      }));

      setProjects(merged);
      setLastUpdated(new Date());
    } catch (e) {
      console.error('Failed to fetch projects', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  return (
    <div className="min-h-screen bg-slate-900">
      <header className="border-b border-slate-700/50 bg-slate-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center text-white font-bold text-sm">B</div>
            <h1 className="text-xl font-bold text-white">BuildForge Dashboard</h1>
            <span className="text-xs text-slate-500 ml-2">{projects.length} projects</span>
          </div>
          <div className="flex items-center gap-3">
            {lastUpdated && (
              <span className="text-xs text-slate-400">
                Updated {lastUpdated.toLocaleTimeString()}
              </span>
            )}
            <button
              onClick={fetchData}
              disabled={loading}
              className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors text-slate-400 hover:text-white disabled:opacity-50"
            >
              <svg className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6">
        <ProjectGrid projects={projects} />
      </main>
    </div>
  );
}
