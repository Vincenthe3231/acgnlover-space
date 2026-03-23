"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { heroSlides } from "@/data/landing/mockData";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

export default function HeroCarousel() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.8 }}
      className="relative w-full"
    >
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        effect="fade"
        loop
        className="h-[60vh] w-full overflow-hidden rounded-2xl sm:h-[70vh]"
      >
        {heroSlides.map((slide, i) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full min-h-[60vh] w-full sm:min-h-[70vh]">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, min(80rem, 100vw)"
                priority={i === 0}
              />
              <div className="from-background via-background/60 absolute inset-0 bg-gradient-to-t to-transparent" />
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="absolute right-0 bottom-0 left-0 p-6 sm:p-10"
              >
                <Badge className="bg-accent text-accent-foreground mb-3">{slide.tag}</Badge>
                <p className="text-secondary mb-1 text-sm font-semibold">{slide.subtitle}</p>
                <h2 className="glow-text mb-3 text-3xl leading-tight font-extrabold sm:text-5xl">
                  {slide.title}
                </h2>
                <p className="text-muted-foreground mb-4 max-w-lg">{slide.description}</p>
                <Button className="glow-border gap-2">
                  Read More <ArrowRight className="h-4 w-4" />
                </Button>
              </motion.div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </motion.section>
  );
}
