import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
export default function MainLayout({children}: Readonly<{children: React.ReactNode}>){return <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]"><Header/><div className="flex min-h-[calc(100vh-92px)]"><Sidebar/><main className="min-w-0 flex-1 p-5 lg:p-7">{children}</main></div></div>}
