export type BuildStatus = 'Pass' | 'Failed' | 'Died' | 'Cancelled';

/** Normalize legacy "Built" status to "Pass" */
export function normalizeBuildStatus(status: string): BuildStatus {
  if (status === 'Built') return 'Pass';
  return status as BuildStatus;
}

export interface BuildEntry {
  BUILD_ID: string;
  FIRED_TS: string;
  BUILD_START: string;
  RESULT: 'P' | 'F';
  STATUS: BuildStatus;
  DURATION_SECONDS: number;
  BUILD_TAG: string;
  BF_RESULT_ID: string | null;
  FAILED_STEP_NAME: string | null;
  STEP_TYPE: string | null;
  STEP_SEQUENCE: number | null;
  LOG_TYPE: string | null;
  ERROR_MESSAGE: string | null;
  ERROR_TEXT: string | null;
  ERROR_TIMESTAMP: string | null;
}

export interface ProjectHistory {
  project_id: string;
  project_name: string;
  lookback_days: number;
  build_count: number;
  history: BuildEntry[];
}

export interface ProjectSchedule {
  PROJECT_ID: string;
  PROJECT_NAME: string;
  SCHEDULE_ACTIVE: string | null;
  CRON_EXPRESSION: string;
  CRON_DESCRIPTION: string | null;
  SELECTOR_NAME: string;
  LAST_RUN_TS: string | null;
  LAST_RUN_RESULT: 'P' | 'F' | null;
  LAST_FIRED_TS: string | null;
  NEXT_FIRED_TS: string | null;
}

export interface Project {
  id: string;
  name: string;
  schedule: ProjectSchedule;
  history: BuildEntry[];
}
