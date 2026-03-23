"use client";

import { useCanvasCursor } from "@/hooks/useCanvasCursor";

export default function CanvasCursor() {
  useCanvasCursor("canvas-cursor");

  return (
    <canvas
      id="canvas-cursor"
      className="pointer-events-none fixed inset-0 z-[90] h-full w-full"
      aria-hidden
    />
  );
}
