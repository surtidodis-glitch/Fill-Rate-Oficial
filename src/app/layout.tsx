import type { Metadata } from "next";
import "./globals.css";
import { DashboardProvider } from "@/context/DashboardContext";

export const metadata: Metadata = { title: "Fill Rate Dashboard", description: "Dashboard analítico de Fill Rate" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body><DashboardProvider>{children}</DashboardProvider></body></html>;
}
