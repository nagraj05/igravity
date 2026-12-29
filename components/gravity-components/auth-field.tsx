"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, MOTION_REDUCED, useGSAP } from "@/lib/gsap";
import {
  createGravityField,
  type FieldState,
} from "./landing-page/gravity-field";

const centeredBody = (width: number, height: number) => ({
  x: width / 2,
  y: height / 2,
  r: Math.min(width, height) * 0.15,
});

/** The landing page's gravity lattice, centred, for the auth screens. */
export default function AuthField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useGSAP(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const field = createGravityField(canvas, centeredBody);
    const mm = gsap.matchMedia();

    mm.add({ motion: MOTION_OK, reduced: MOTION_REDUCED }, (context) => {
      const motion = context.conditions?.motion;
      const state: FieldState = {
        leanX: 0,
        leanY: 0,
        mass: motion ? 0 : 1,
        angle: -0.7,
      };
      const render = () => field.draw(state);
      const resize = () => {
        field.resize();
        render();
      };
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas);
      const themeObserver = new MutationObserver(render);
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class", "data-theme"],
      });

      if (motion) {
        gsap.ticker.add(render);
        gsap.to(state, { mass: 1, duration: 1.8, ease: "expo.out" });
        gsap.to(state, {
          angle: `+=${Math.PI * 2}`,
          duration: 16,
          ease: "none",
          repeat: -1,
        });
      }

      return () => {
        gsap.ticker.remove(render);
        resizeObserver.disconnect();
        themeObserver.disconnect();
      };
    });
  });

  return (
    <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
  );
}
