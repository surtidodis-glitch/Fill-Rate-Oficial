"use client";
import { createContext, useContext, useMemo, useState } from "react";
import type { DashboardContextValue, DashboardFileMeta } from "@/types/dashboard";
const DashboardContext = createContext<DashboardContextValue | null>(null);
export function DashboardProvider({children}: Readonly<{children: React.ReactNode}>) {
 const [fileMeta,setFileMeta]=useState<DashboardFileMeta|null>(null);
 const value=useMemo<DashboardContextValue>(()=>({fileMeta,setFileMeta,resetDashboard:()=>setFileMeta(null)}),[fileMeta]);
 return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}
export function useDashboard(){const context=useContext(DashboardContext);if(!context)throw new Error("useDashboard debe utilizarse dentro de <DashboardProvider>.");return context;}
