"use client";
import { BarChart3 } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
export default function Header(){const {fileMeta}=useDashboard();return <header className="border-b border-[var(--border)] bg-[var(--surface)]/90 px-5 py-5 backdrop-blur lg:px-8"><div className="mx-auto flex max-w-[1800px] flex-col items-center justify-center text-center"><div className="mb-2 flex items-center gap-2 text-indigo-300"><BarChart3 className="h-5 w-5"/><span className="text-[11px] font-semibold uppercase tracking-[0.22em]">Dashboard Analítico</span></div><h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">{fileMeta?.displayName ?? "Fill Rate Dashboard"}</h1></div></header>}
