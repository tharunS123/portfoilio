"use client";

import { useEffect, useRef, type RefObject } from "react";

export type Frame = {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  /** Milliseconds from performance.now(). */
  now: number;
  /** True when the visitor asked for reduced motion. */
  still: boolean;
  styles: CSSStyleDeclaration;
};

export type Scene = {
  /** Draws one frame. Return true to ask for another. */
  draw: (frame: Frame) => boolean | void;
  /** Called once, the first time the canvas is on screen. */
  onEnter?: () => void;
  /** Extra listeners; return a cleanup. `invalidate` schedules a frame. */
  setup?: (canvas: HTMLCanvasElement, invalidate: () => void) => (() => void) | void;
};

/**
 * Runs a canvas scene on demand. A frame is only drawn when something in the
 * scene changed and the canvas is on screen; scrolling never draws one, so the
 * browser can move the finished picture by itself. Resizing redraws.
 *
 * `create` runs once, on mount; put the scene's own state in its closure.
 */
export function useCanvas(create: () => Scene): RefObject<HTMLCanvasElement | null> {
  const ref = useRef<HTMLCanvasElement>(null);
  const createRef = useRef(create);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const scene = createRef.current();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const styles = getComputedStyle(canvas);
    let frame = 0;
    let visible = false;
    let entered = false;
    let stale = true;
    let width = 0;
    let height = 0;

    const invalidate = () => {
      stale = true;
      if (visible && !frame) frame = requestAnimationFrame(render);
    };

    function render(now: number) {
      frame = 0;
      if (!width || !height || !ctx) return;
      stale = false;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      if (scene.draw({ ctx, width, height, now, still: reduced.matches, styles })) invalidate();
    }

    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      stale = true;
      // Setting the size clears the canvas; repaint now rather than flash.
      if (visible) render(performance.now());
    });
    resize.observe(canvas);

    const seen = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !entered && entry.intersectionRatio >= 0.35) {
          entered = true;
          scene.onEnter?.();
          stale = true;
        }
        if (visible && stale) invalidate();
      },
      { threshold: [0, 0.35] }
    );
    seen.observe(canvas);

    const cleanup = scene.setup?.(canvas, invalidate);
    reduced.addEventListener("change", invalidate);
    document.fonts?.ready.then(invalidate);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      cleanup?.();
      reduced.removeEventListener("change", invalidate);
    };
  }, []);

  return ref;
}
