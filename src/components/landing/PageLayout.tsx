"use client";

import { useEffect } from "react";
import Navbar from "@/components/landing/Navbar";
import BottomNav from "@/components/landing/BottomNav";
import { useHydration } from "@/hooks/useHydration";
import { useThemeStore } from "@/store/themeStore";

interface PageLayoutProps {
  children: React.ReactNode;
}

export default function PageLayout({ children }: PageLayoutProps) {
  const theme = useThemeStore((s) => s.theme);
  const hydrated = useHydration();

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.setAttribute("data-theme", theme);
  }, [hydrated, theme]);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pt-24 pb-24 sm:px-6 md:pb-16">{children}</main>
      <BottomNav />
    </div>
  );
}
