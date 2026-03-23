"use client";

import { motion } from "framer-motion";
import { Heart, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TehTarikTip() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      viewport={{ once: true }}
      className="glass-card flex flex-col rounded-2xl p-5"
    >
      <h3 className="text-foreground mb-2 flex items-center gap-2 text-lg font-bold">
        ☕ Teh Tarik Tipping
      </h3>
      <p className="text-muted-foreground mb-4 text-sm">
        Belanja your fav creator a teh tarik! Just RM1 🍵
      </p>
      <div className="mb-4 flex gap-2">
        {["RM1", "RM3", "RM5"].map((amt) => (
          <motion.button
            key={amt}
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="border-primary/30 text-primary hover:bg-primary/25 flex-1 rounded-xl border bg-primary/15 py-2 text-sm font-bold transition-colors"
          >
            {amt}
          </motion.button>
        ))}
      </div>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" className="neon-border flex-1 gap-1.5 text-xs">
          <QrCode className="h-3.5 w-3.5" /> DuitNow
        </Button>
        <Button variant="outline" size="sm" className="neon-border flex-1 gap-1.5 text-xs">
          <Heart className="h-3.5 w-3.5" /> Touch &apos;n Go
        </Button>
      </div>
    </motion.div>
  );
}
