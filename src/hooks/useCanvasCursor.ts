"use client";

import { useEffect, useRef } from "react";

type Vec = { x: number; y: number };

const CONFIG = {
  friction: 0.5,
  trails: 20,
  size: 50,
  dampening: 0.25,
  tension: 0.98,
} as const;

class Oscillator {
  phase: number;
  offset: number;
  frequency: number;
  amplitude: number;
  private current = 0;

  constructor(opts?: Partial<Pick<Oscillator, "phase" | "offset" | "frequency" | "amplitude">>) {
    this.phase = opts?.phase ?? 0;
    this.offset = opts?.offset ?? 0;
    this.frequency = opts?.frequency ?? 0.001;
    this.amplitude = opts?.amplitude ?? 1;
  }

  update() {
    this.phase += this.frequency;
    this.current = this.offset + Math.sin(this.phase) * this.amplitude;
    return this.current;
  }

  value() {
    return this.current;
  }
}

class Node {
  x = 0;
  y = 0;
  vx = 0;
  vy = 0;
}

class Line {
  spring: number;
  friction: number;
  nodes: Node[] = [];

  constructor(opts: { spring: number }) {
    this.spring = opts.spring + 0.1 * Math.random() - 0.02;
    this.friction = CONFIG.friction + 0.01 * Math.random() - 0.002;
    for (let n = 0; n < CONFIG.size; n++) {
      const node = new Node();
      node.x = pos.x;
      node.y = pos.y;
      this.nodes.push(node);
    }
  }

  update() {
    let e = this.spring;
    const t0 = this.nodes[0];
    t0.vx += (pos.x - t0.x) * e;
    t0.vy += (pos.y - t0.y) * e;

    for (let i = 0, a = this.nodes.length; i < a; i++) {
      const t = this.nodes[i];
      if (i > 0) {
        const n = this.nodes[i - 1];
        t.vx += (n.x - t.x) * e;
        t.vy += (n.y - t.y) * e;
        t.vx += n.vx * CONFIG.dampening;
        t.vy += n.vy * CONFIG.dampening;
      }
      t.vx *= this.friction;
      t.vy *= this.friction;
      t.x += t.vx;
      t.y += t.vy;
      e *= CONFIG.tension;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    let e: Node;
    let t: Node;
    let n = this.nodes[0].x;
    let i = this.nodes[0].y;
    ctx.beginPath();
    ctx.moveTo(n, i);
    let a = 1;
    const o = this.nodes.length - 2;
    for (; a < o; a++) {
      e = this.nodes[a];
      t = this.nodes[a + 1];
      n = 0.5 * (e.x + t.x);
      i = 0.5 * (e.y + t.y);
      ctx.quadraticCurveTo(e.x, e.y, n, i);
    }
    e = this.nodes[a];
    t = this.nodes[a + 1];
    ctx.quadraticCurveTo(e.x, e.y, t.x, t.y);
    ctx.stroke();
    ctx.closePath();
  }
}

const pos: Vec = { x: 0, y: 0 };

function getStrokeColor(oscHue: number): string {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim();
  const parts = raw.split(/\s+/).filter(Boolean);
  if (parts.length >= 3) {
    const h = parseFloat(parts[0]) || 280;
    const s = parts[1];
    const l = parts[2];
    const nh = (h + (oscHue % 40) - 20 + 360) % 360;
    return `hsl(${nh} ${s} ${l} / 0.22)`;
  }
  return `hsla(${Math.round(oscHue) % 360}, 50%, 50%, 0.2)`;
}

export function useCanvasCursor(canvasId = "canvas-cursor") {
  const rafRef = useRef<number | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const oscRef = useRef<Oscillator | null>(null);
  const runningRef = useRef(false);
  const linesRef = useRef<Line[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const trailCount = reduceMotion ? 6 : coarse ? 8 : CONFIG.trails;

    const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const canvasCtx = ctx;
    ctxRef.current = ctx;
    runningRef.current = true;

    const osc = new Oscillator({
      phase: Math.random() * 2 * Math.PI,
      amplitude: 85,
      frequency: 0.0015,
      offset: 285,
    });
    oscRef.current = osc;

    function initLines() {
      const next: Line[] = [];
      for (let e = 0; e < trailCount; e++) {
        next.push(new Line({ spring: 0.4 + (e / trailCount) * 0.025 }));
      }
      linesRef.current = next;
    }

    function onMouseMove(ev: MouseEvent) {
      pos.x = ev.clientX;
      pos.y = ev.clientY;
    }

    function onTouchMove(ev: TouchEvent) {
      if (ev.touches.length) {
        pos.x = ev.touches[0].pageX;
        pos.y = ev.touches[0].pageY;
      }
      // Do not call preventDefault — it blocks vertical scroll on mobile.
    }

    function onTouchStart(ev: TouchEvent) {
      if (ev.touches.length === 1) {
        pos.x = ev.touches[0].pageX;
        pos.y = ev.touches[0].pageY;
      }
    }

    function resizeCanvas() {
      canvasCtx.canvas.width = window.innerWidth;
      canvasCtx.canvas.height = window.innerHeight;
    }

    function onResize() {
      resizeCanvas();
    }

    function renderLoop() {
      const c = ctxRef.current;
      const o = oscRef.current;
      if (!c || !o || !runningRef.current) return;

      c.globalCompositeOperation = "source-over";
      c.clearRect(0, 0, c.canvas.width, c.canvas.height);
      c.globalCompositeOperation = "lighter";
      c.strokeStyle = getStrokeColor(o.update());
      c.lineWidth = 1;

      const ls = linesRef.current;
      for (let t = 0; t < ls.length; t++) {
        ls[t].update();
        ls[t].draw(c);
      }

      if (runningRef.current) {
        rafRef.current = window.requestAnimationFrame(renderLoop);
      }
    }

    resizeCanvas();
    pos.x = window.innerWidth / 2;
    pos.y = window.innerHeight / 2;
    initLines();
    renderLoop();

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);

    return () => {
      runningRef.current = false;
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      ctxRef.current = null;
      oscRef.current = null;
      linesRef.current = [];
    };
  }, [canvasId]);
}
