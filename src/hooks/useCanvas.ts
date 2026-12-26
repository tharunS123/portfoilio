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
  /** Redraw while the page scrolls. */
  scroll?: boolean;
  /** Extra listeners; return a cleanup. `invalidate` schedules a frame. */
  setup?: (canvas: HTMLCanvasElement, invalidate: () => void) => (() => void) | void;
};

/**
 * Runs a canvas scene on demand. Frames are only drawn when something changed
 * and the canvas is on screen, so an idle page costs nothing. Resizing and
 * light or dark switches redraw by themselves.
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
    const dark = window.matchMedia("(prefers-color-scheme: dark)");
    const styles = getComputedStyle(canvas);
    let frame = 0;
    let visible = false;
    let entered = false;
    let width = 0;
    let height = 0;

    const invalidate = () => {
      if (visible && !frame) frame = requestAnimationFrame(render);
    };

    function render(now: number) {
      frame = 0;
      if (!width || !height || !ctx) return;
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
        }
        invalidate();
      },
      { threshold: [0, 0.35] }
    );
    seen.observe(canvas);

    const cleanup = scene.setup?.(canvas, invalidate);
    if (scene.scroll) window.addEventListener("scroll", invalidate, { passive: true });
    reduced.addEventListener("change", invalidate);
    dark.addEventListener("change", invalidate);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      cleanup?.();
      window.removeEventListener("scroll", invalidate);
      reduced.removeEventListener("change", invalidate);
      dark.removeEventListener("change", invalidate);
    };
  }, []);

  return ref;
}
