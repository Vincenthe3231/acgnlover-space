"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { LiquidGlassCard } from "@/components/ui/liquid-glass";
import { cn } from "@/lib/utils";
import { useThemeStore, themeConfig, type ThemeMode } from "@/store/themeStore";

const searchItems = [
  { label: "Home", path: "/", emoji: "🏠" },
  { label: "Events", path: "/events", emoji: "🎪" },
  { label: "Manga & Novels", path: "/manga", emoji: "📚" },
  { label: "Community", path: "/community", emoji: "🎮" },
  { label: "Comic Fiesta 2026", path: "/events?location=klcc", emoji: "🎭" },
  { label: "Gacha Luck Wall", path: "/community", emoji: "🎰" },
  { label: "Cosplay Lens", path: "/community", emoji: "📸" },
];

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Events", path: "/events" },
  { label: "Manga", path: "/manga" },
  { label: "Community", path: "/community" },
];

export default function BottomNav() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const theme = useThemeStore((s) => s.theme);
  const setTheme = useThemeStore((s) => s.setTheme);

  const filtered = searchItems.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase()),
  );

  const handleSelect = (path: string) => {
    router.push(path);
    setSearchOpen(false);
    setQuery("");
  };

  const accent = themeConfig[theme].color;

  return (
    <>
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-background/95 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-border/30 px-4 py-4">
              <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Find..."
                className="placeholder:text-muted-foreground flex-1 bg-transparent text-lg text-foreground outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setQuery("");
                }}
              >
                <X className="h-5 w-5 text-muted-foreground" />
              </button>
            </div>

            <div className="flex-1 space-y-1 overflow-y-auto px-4 py-3">
              {filtered.map((item) => (
                <motion.button
                  key={item.path + item.label}
                  type="button"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  onClick={() => handleSelect(item.path)}
                  className="hover:bg-muted/50 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors"
                >
                  <span className="text-xl">{item.emoji}</span>
                  <span className="font-medium text-foreground">{item.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center p-3 md:hidden">
        <div
          className="relative w-full max-w-[min(100%,21.33rem)] overflow-hidden rounded-full bg-background/25 p-1.5 shadow-[0_8px_28px_rgba(0,0,0,0.18)] backdrop-blur-[2px] transition-[box-shadow,border-color] duration-300 dark:bg-background/20"
          style={{
            border: `1px solid color-mix(in srgb, ${accent} 55%, transparent)`,
            boxShadow: `
              0 0 0 1px color-mix(in srgb, ${accent} 35%, transparent),
              0 0 14px color-mix(in srgb, ${accent} 45%, transparent),
              0 0 28px color-mix(in srgb, ${accent} 28%, transparent),
              0 0 44px color-mix(in srgb, ${accent} 14%, transparent),
              inset 0 0 14px color-mix(in srgb, ${accent} 12%, transparent)
            `,
          }}
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />

          <LiquidGlassCard
            draggable={false}
            glowIntensity="none"
            shadowIntensity="none"
            borderRadius="9999px"
            blurIntensity="sm"
            className="relative w-full px-2 py-1.5"
          >
            <div className="relative z-30 flex h-11 w-full items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className={cn(
                  "bg-muted/45 text-muted-foreground hover:bg-muted/65 flex h-9 flex-1 items-center gap-2.5 rounded-full px-3 text-sm transition-colors",
                  "border border-border/15",
                )}
              >
                <Search className="h-4 w-4 shrink-0" />
                <span>Find...</span>
              </button>

              <div className="bg-border/40 h-6 w-px shrink-0" />

              <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger asChild>
                  <button
                    type="button"
                    className="hover:bg-muted/50 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/15 transition-colors"
                  >
                    <Menu className="h-5 w-5 text-foreground" />
                  </button>
                </SheetTrigger>
                <SheetContent
                  side="bottom"
                  className="glass-card max-h-[70vh] rounded-t-3xl border-border/30"
                >
                  <SheetTitle className="flex justify-center font-normal">
                    <Image
                      src="/logo3.png"
                      alt="OtakuMY"
                      width={320}
                      height={96}
                      className="brand-logo brand-logo--compact"
                    />
                  </SheetTitle>
                  <div className="mt-6 flex flex-col gap-2">
                    {navLinks.map((link) => (
                      <button
                        key={link.label}
                        type="button"
                        onClick={() => {
                          router.push(link.path);
                          setMenuOpen(false);
                        }}
                        className={cn(
                          "rounded-xl px-4 py-3 text-left text-lg font-medium transition-colors",
                          pathname === link.path
                            ? "bg-primary/15 text-primary"
                            : "text-foreground hover:bg-muted/50",
                        )}
                      >
                        {link.label}
                      </button>
                    ))}
                  </div>

                  <div className="border-border/30 mt-6 border-t pt-4">
                    <p className="text-muted-foreground mb-3 px-4 text-xs uppercase tracking-wider">
                      Theme
                    </p>
                    <div className="grid grid-cols-4 gap-2 px-4">
                      {(Object.keys(themeConfig) as ThemeMode[]).map((key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setTheme(key)}
                          className={cn(
                            "flex flex-col items-center gap-1.5 rounded-xl py-2.5 text-xs transition-all",
                            theme === key
                              ? "bg-primary/20 ring-1 ring-primary/40"
                              : "hover:bg-muted/50",
                          )}
                        >
                          <span
                            className="border-border/50 h-4 w-4 rounded-full border"
                            style={{ backgroundColor: themeConfig[key].color }}
                          />
                          <span className="text-muted-foreground">{themeConfig[key].emoji}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </LiquidGlassCard>
        </div>
      </div>
    </>
  );
}
