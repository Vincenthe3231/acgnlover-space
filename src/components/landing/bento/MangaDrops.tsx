"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { mangaDrops } from "@/data/landing/mockData";

export default function MangaDrops() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="glass-card h-full rounded-2xl p-5"
    >
      <h3 className="text-foreground mb-4 flex items-center gap-2 text-lg font-bold">
        📚 Latest Manga/Novel Drops
      </h3>
      <div className="space-y-3">
        {mangaDrops.map((m) => (
          <motion.div
            key={m.id}
            whileHover={{ x: 4, scale: 1.01 }}
            className="hover:bg-muted/50 flex cursor-pointer items-center justify-between rounded-xl bg-muted/30 p-3 backdrop-blur-sm transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{m.cover}</span>
              <div>
                <p className="text-foreground text-sm font-semibold">{m.title}</p>
                <p className="text-muted-foreground text-xs">{m.chapter}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground text-xs">⏱ {m.readTime}</span>
              {m.isNew && (
                <Badge variant="default" className="px-1.5 py-0 text-[10px]">
                  NEW
                </Badge>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
