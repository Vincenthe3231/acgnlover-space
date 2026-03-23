"use client";

import { motion } from "framer-motion";
import { Camera, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CosplayLens() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      viewport={{ once: true }}
      className="glass-card flex h-[404px] flex-col items-center justify-center rounded-2xl p-5 text-center"
    >
      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        className="bg-primary/20 mb-4 flex h-16 w-16 items-center justify-center rounded-full"
      >
        <Camera className="text-primary h-8 w-8" />
      </motion.div>
      <h3 className="text-foreground mb-2 text-lg font-bold">AI Cosplay Lens</h3>
      <p className="text-muted-foreground mb-4 text-sm">
        Upload a selfie → AI transforms you into your fav character!
      </p>
      <Button className="glow-border gap-2">
        <Sparkles className="h-4 w-4" /> Try AI Cosplay
      </Button>
    </motion.div>
  );
}
