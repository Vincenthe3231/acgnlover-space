"use client";

import { motion } from "framer-motion";
import PageLayout from "@/components/landing/PageLayout";
import HeroCarousel from "@/components/landing/HeroCarousel";
import BentoGrid from "@/components/landing/BentoGrid";
import QuickAccess from "@/components/landing/QuickAccess";

export default function LandingPage() {
  return (
    <PageLayout>
      <div className="space-y-8">
        <section id="hero">
          <HeroCarousel />
        </section>

        <QuickAccess />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3"
        >
          <h2 className="glow-text text-2xl font-bold">The Pulse</h2>
          <span className="text-muted-foreground bg-muted rounded-full px-2 py-1 text-xs">
            🇲🇾 Curated for Malaysia
          </span>
        </motion.div>

        <section id="bento">
          <BentoGrid />
        </section>

        <footer className="text-muted-foreground border-border/30 border-t py-8 text-center text-xs">
          <p>OtakuMY © 2026 — Built with 💜 for Malaysian otaku</p>
          <p className="text-muted-foreground/60 mt-1">Mantap boss! 🚀</p>
        </footer>
      </div>
    </PageLayout>
  );
}
