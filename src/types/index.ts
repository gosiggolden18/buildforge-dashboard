export type BuildResult = 'pass' | 'failed' | 'died' | 'cancelled';

export interface Build {
  tag: string;
  timestamp: string;
  result: BuildResult;
  durationSeconds: number;
  failedStep?: string;
  error?: string;
}

export interface Project {
  id: string;
  name: string;
  lastRun: string;
  nextRun: string;
  builds: Build[];
}
