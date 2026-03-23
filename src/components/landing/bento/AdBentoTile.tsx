"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface AdBentoTileProps {
  label: string;
  tag: string;
  delay?: number;
}

export default function AdBentoTile({ label, tag, delay = 0.4 }: AdBentoTileProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02, y: -2 }}
      className="glass-card flex aspect-[4/3] flex-col items-center justify-center rounded-2xl p-5 text-center sm:aspect-auto sm:min-h-[160px]"
    >
      <div className="mb-2 text-3xl">📢</div>
      <p className="text-foreground mb-1 text-sm font-semibold">{label}</p>
      <Badge variant="outline" className="text-muted-foreground border-border/50 text-[10px]">
        {tag}
      </Badge>
      <p className="text-muted-foreground/60 mt-2 text-[10px]">Integrated Ad Slot</p>
    </motion.div>
  );
}
