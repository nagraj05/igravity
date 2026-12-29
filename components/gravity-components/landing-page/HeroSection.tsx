"use client";

import { useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SIGNUP_URL } from "@/constants/app-routes";
import { gsap, MOTION_OK, MOTION_REDUCED, SplitText, useGSAP } from "@/lib/gsap";
import { createGravityField, getBody, type FieldState } from "./gravity-field";

/** Centre of an element relative to `root`, ignoring any transforms. */
function centerWithin(el: HTMLElement, root: HTMLElement) {
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

export default function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useGSAP(
    () => {
      const hero = root.current;
      const canvas = canvasRef.current;
      if (!hero || !canvas) return;

      const field = createGravityField(canvas);
      const mm = gsap.matchMedia();

      mm.add(MOTION_REDUCED, () => {
        const still: FieldState = { leanX: 0, leanY: 0, mass: 1, angle: -0.7 };
        const render = () => {
          field.resize();
          field.draw(still);
        };
        const resizeObserver = new ResizeObserver(render);
        resizeObserver.observe(canvas);
        // Nothing redraws per frame here, so repaint when the theme changes.
        const themeObserver = new MutationObserver(render);
        themeObserver.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["class", "data-theme"],
        });
        return () => {
          resizeObserver.disconnect();
          themeObserver.disconnect();
        };
      });

      mm.add(MOTION_OK, () => {
        const state: FieldState = { leanX: 0, leanY: 0, mass: 0, angle: -0.7 };

        // Draw loop, paused while the hero is off screen.
        let visible = true;
        const render = () => {
          if (visible) field.draw(state);
        };
        field.resize();
        gsap.ticker.add(render);
        const resizeObserver = new ResizeObserver(() => {
          field.resize();
          render();
        });
        resizeObserver.observe(canvas);
        const visibility = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
        });
        visibility.observe(hero);

        gsap.to(state, {
          angle: `+=${Math.PI * 2}`,
          duration: 16,
          ease: "none",
          repeat: -1,
        });

        // Entrance: the body forms, the lattice sinks, the words settle.
        const split = SplitText.create(".hero-title", { type: "words,chars" });
        gsap.set(".hero-title", { autoAlpha: 1 });
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .to(state, { mass: 1, duration: 1.8, ease: "expo.out" }, 0.1)
          .fromTo(
            split.words,
            { y: -48, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.09 },
            0.2,
          )
          .fromTo(
            ".hero-intro",
            { y: 16, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.1 },
            0.7,
          );

        // Scroll: every letter of the headline falls into the body.
        const target = () => getBody(hero.offsetWidth, hero.offsetHeight);
        gsap
          .timeline({
            scrollTrigger: {
              trigger: hero,
              start: () => `top ${hero.offsetTop}px`,
              end: "+=90%",
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          })
          .to(".hero-details", { autoAlpha: 0, y: 24, duration: 0.25 }, 0)
          .to(
            split.chars,
            {
              x: (_, el: HTMLElement) => target().x - centerWithin(el, hero).x,
              y: (_, el: HTMLElement) => target().y - centerWithin(el, hero).y,
              rotation: () => gsap.utils.random(-120, 120),
              scale: 0,
              duration: 0.6,
              ease: "power2.in",
              stagger: { amount: 0.35, from: "end" },
            },
            0.05,
          );

        // The body leans slightly toward the pointer.
        const leanX = gsap.quickTo(state, "leanX", { duration: 1.2, ease: "power3" });
        const leanY = gsap.quickTo(state, "leanY", { duration: 1.2, ease: "power3" });
        const onMove = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const rect = hero.getBoundingClientRect();
          const { x, y } = target();
          leanX((event.clientX - rect.left - x) * 0.06);
          leanY((event.clientY - rect.top - y) * 0.06);
        };
        hero.addEventListener("pointermove", onMove);

        return () => {
          gsap.ticker.remove(render);
          resizeObserver.disconnect();
          visibility.disconnect();
          hero.removeEventListener("pointermove", onMove);
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative h-[calc(100svh-4rem)] min-h-[36rem] w-full overflow-hidden"
    >
      <noscript>
        <style>{`.hero-title, .hero-intro { visibility: visible !important; }`}</style>
      </noscript>

      <canvas
        ref={canvasRef}
        aria-hidden
        className="absolute inset-0 h-full w-full mask-[radial-gradient(circle_at_50%_80%,black_25%,transparent_75%)] lg:mask-[radial-gradient(circle_at_76%_50%,black_20%,transparent_62%)]"
      />

      <div className="pointer-events-none relative mx-auto flex h-full max-w-6xl flex-col px-4 pt-14 sm:px-8 lg:justify-center lg:pt-0">
        <h1 className="hero-title max-w-[11ch] text-5xl leading-[1.05] font-bold tracking-tighter text-balance motion-safe:invisible sm:text-7xl lg:text-8xl">
          What pulls you in?
        </h1>
        <div className="hero-details mt-6 max-w-md lg:mt-8">
          <p className="hero-intro text-base leading-relaxed text-muted-foreground motion-safe:invisible sm:text-lg">
            Gravity is a social space built around thoughts, depth, and meaning.
            Not likes, not noise.
          </p>
          <div className="hero-intro pointer-events-auto mt-8 flex w-fit items-center gap-3 motion-safe:invisible">
            <Button asChild size="lg" className="h-11">
              <Link href={SIGNUP_URL}>Sign up</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="h-11">
              <a href="#principles">How it&apos;s different</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
