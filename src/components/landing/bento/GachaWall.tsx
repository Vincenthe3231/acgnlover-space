"use client";

import { motion } from "framer-motion";
import { gachaPulls } from "@/data/landing/mockData";

const rarityColors: Record<number, string> = {
  3: "border-accent/40",
  4: "border-secondary/60",
  5: "border-primary/80",
  6: "border-accent",
};

export default function GachaWall() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      viewport={{ once: true }}
      className="glass-card h-full rounded-2xl p-5"
    >
      <h3 className="text-foreground mb-4 text-lg font-bold">🎰 Gacha Luck Wall</h3>
      <div className="scrollbar-thin max-h-[320px] space-y-2 overflow-y-auto pr-1">
        {gachaPulls.map((pull, i) => (
          <motion.div
            key={pull.id}
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.08 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className={`bg-muted/30 flex items-center justify-between rounded-xl border p-3 backdrop-blur-sm ${rarityColors[pull.rarity] || "border-border/50"}`}
          >
            <div className="flex items-center gap-2.5">
              <span className="text-xl">{pull.emoji}</span>
              <div>
                <p className="text-foreground text-sm font-semibold">{pull.item}</p>
                <p className="text-muted-foreground text-xs">{pull.game}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-primary text-xs font-medium">@{pull.user}</p>
              <p className="text-muted-foreground text-[10px]">{pull.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
