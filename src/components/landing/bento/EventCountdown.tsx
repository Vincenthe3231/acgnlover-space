"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { events } from "@/data/landing/mockData";

const getTimeLeft = (date: string) => {
  const diff = new Date(date).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, mins: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
  };
};

export default function EventCountdown() {
  const [timers, setTimers] = useState(events.map((e) => getTimeLeft(e.date)));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(events.map((e) => getTimeLeft(e.date)));
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      viewport={{ once: true }}
      className="glass-card rounded-2xl p-5"
    >
      <h3 className="text-foreground mb-4 text-lg font-bold">🎪 Event Countdown</h3>
      <div className="space-y-4">
        {events.map((event, i) => (
          <motion.div
            key={event.id}
            whileHover={{ scale: 1.02 }}
            className="bg-muted/30 rounded-xl p-3 backdrop-blur-sm"
          >
            <div className="mb-2 flex items-center gap-2">
              <span className="text-xl">{event.emoji}</span>
              <div>
                <p className="text-foreground text-sm font-semibold">{event.name}</p>
                <p className="text-muted-foreground text-xs">📍 {event.location}</p>
              </div>
            </div>
            <div className="flex gap-2">
              {[
                { val: timers[i].days, label: "D" },
                { val: timers[i].hours, label: "H" },
                { val: timers[i].mins, label: "M" },
              ].map((t) => (
                <div
                  key={t.label}
                  className="border-primary/20 bg-primary/10 flex-1 rounded-lg border py-1.5 text-center"
                >
                  <span className="text-primary glow-text text-lg font-bold">{t.val}</span>
                  <span className="text-muted-foreground ml-0.5 text-[10px]">{t.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
