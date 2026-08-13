export interface DashboardFileMeta { fileName: string; displayName: string; }
export interface DashboardState { fileMeta: DashboardFileMeta | null; }
export interface DashboardContextValue extends DashboardState { setFileMeta: (meta: DashboardFileMeta | null) => void; resetDashboard: () => void; }
