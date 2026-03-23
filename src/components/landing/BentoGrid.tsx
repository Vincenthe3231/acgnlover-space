"use client";

import { motion } from "framer-motion";
import MangaDrops from "@/components/landing/bento/MangaDrops";
import EventCountdown from "@/components/landing/bento/EventCountdown";
import GachaWall from "@/components/landing/bento/GachaWall";
import CosplayLens from "@/components/landing/bento/CosplayLens";
import TehTarikTip from "@/components/landing/bento/TehTarikTip";
import AdBentoTile from "@/components/landing/bento/AdBentoTile";

export default function BentoGrid() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      viewport={{ once: true }}
      className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      <div className="sm:col-span-2 lg:col-span-2">
        <MangaDrops />
      </div>
      <EventCountdown />
      <GachaWall />
      <div className="sm:col-span-2 lg:col-span-1">
        <CosplayLens />
      </div>
      <TehTarikTip />
      <AdBentoTile label="Shopee Deals" tag="Affiliate" delay={0.3} />
      <AdBentoTile label="Lazada Anime Merch" tag="Sponsored" delay={0.35} />
      <AdBentoTile label="Gaming Peripherals" tag="Ad Network" delay={0.4} />
    </motion.section>
  );
}
