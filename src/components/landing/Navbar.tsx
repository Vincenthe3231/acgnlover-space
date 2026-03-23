"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useThemeStore, themeConfig, type ThemeMode } from "@/store/themeStore";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Events", href: "/events" },
  { label: "Manga", href: "/manga" },
  { label: "Community", href: "/community" },
];

export default function Navbar() {
  const pathname = usePathname();
  const theme = useThemeStore((s) => s.theme);
  const setTheme = useThemeStore((s) => s.setTheme);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/30 bg-background/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between px-4 py-2 sm:px-6">
        <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 520, damping: 28 }}>
          <Link href="/" className="flex items-center">
            <Image
              src="/logo3.png"
              alt="OtakuMY"
              width={360}
              height={120}
              priority
              className="brand-logo"
            />
          </Link>
        </motion.div>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <motion.div key={link.label} whileHover={{ y: -2 }}>
              <Link
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "text-primary glow-text"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            </motion.div>
          ))}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2 neon-border">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: themeConfig[theme].color }}
                />
                {themeConfig[theme].emoji} {themeConfig[theme].label}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 border-border bg-card">
              {(Object.keys(themeConfig) as ThemeMode[]).map((key) => (
                <DropdownMenuItem
                  key={key}
                  onClick={() => setTheme(key)}
                  className={`cursor-pointer gap-2 ${theme === key ? "bg-primary/20 text-primary" : ""}`}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-border"
                    style={{ backgroundColor: themeConfig[key].color }}
                  />
                  {themeConfig[key].emoji} {themeConfig[key].label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </motion.nav>
  );
}
