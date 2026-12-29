"use client";

import { useRef, type ReactNode } from "react";
import { Eye, Heart, Repeat2 } from "lucide-react";
import { gsap, MOTION_OK, MOTION_REDUCED, useGSAP } from "@/lib/gsap";

const COUNTERS = [
  { icon: Heart, value: "2,418" },
  { icon: Repeat2, value: "307" },
  { icon: Eye, value: "91k" },
];

/** Resting positions, as percentages of the scene. */
const IDEAS = [
  { label: "deep sea", x: 26, y: 24 },
  { label: "typefaces", x: 72, y: 20 },
  { label: "sourdough", x: 82, y: 56 },
  { label: "old maps", x: 62, y: 84 },
  { label: "jazz", x: 24, y: 76 },
];

const FEED_LINES = ["w-4/5", "w-3/5", "w-11/12", "w-2/3"];

function SkeletonPost({ width }: { width: string }) {
  return (
    <div className="flex gap-3 rounded-lg border bg-card p-4">
      <div className="size-8 shrink-0 rounded-full bg-muted" />
      <div className="flex-1 space-y-2 pt-1">
        <div className="h-2 w-1/4 rounded-full bg-muted-foreground/30" />
        <div className={`h-2 rounded-full bg-muted ${width}`} />
        <div className="h-2 w-1/2 rounded-full bg-muted" />
      </div>
    </div>
  );
}

function NoLikesScene() {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-lg border bg-card p-5">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-full bg-primary" />
          <div className="h-2 w-20 rounded-full bg-muted-foreground/30" />
        </div>
        <p className="mt-4 text-sm leading-relaxed">
          Why do old libraries feel quiet even when they&apos;re full?
        </p>
        <div className="mt-5 flex h-5 gap-6 text-xs text-muted-foreground">
          {COUNTERS.map(({ icon: Icon, value }) => (
            <span key={value} className="counter flex items-center gap-1.5">
              <Icon className="size-4" />
              {value}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function IdeasScene() {
  return (
    <div className="ideas relative h-full">
      {["h-[42%]", "h-[78%]"].map((size) => (
        <div
          key={size}
          className={`ring-line absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border ${size}`}
        />
      ))}
      <div className="absolute top-1/2 left-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
      {IDEAS.map(({ label, x, y }) => (
        <div
          key={label}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${x}%`, top: `${y}%` }}
        >
          <span
            data-x={x}
            data-y={y}
            className="idea block rounded-full border bg-card px-3 py-1.5 text-xs whitespace-nowrap sm:text-sm"
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

function FiniteFeedScene() {
  return (
    <div className="feed-window flex h-full flex-col justify-end px-6">
      <div className="feed-track mx-auto w-full max-w-sm space-y-3">
        {FEED_LINES.map((width) => (
          <SkeletonPost key={width} width={width} />
        ))}
        <p className="py-12 text-center text-sm">That&apos;s everything.</p>
      </div>
    </div>
  );
}

const PRINCIPLES: { title: string; body: string; scene: ReactNode }[] = [
  {
    title: "No likes",
    body: "Posts don't compete for attention. They earn gravity through depth.",
    scene: <NoLikesScene />,
  },
  {
    title: "Interest-driven",
    body: "You don't follow people. You fall into ideas and thoughts.",
    scene: <IdeasScene />,
  },
  {
    title: "A finite feed",
    body: "No infinite scroll. Read what's there, then leave fulfilled.",
    scene: <FiniteFeedScene />,
  },
];

export default function PrinciplesSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_REDUCED, () => {
        gsap.set(".counter", { autoAlpha: 0 });
      });

      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".principle-copy").forEach((copy) => {
          gsap.from(copy.children, {
            y: 32,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: copy, start: "top 85%" },
          });
        });

        // The counters lose their grip and drop out of the post.
        gsap.to(".counter", {
          y: 260,
          rotation: (i) => [-50, 35, 80][i],
          duration: 0.9,
          ease: "power2.in",
          stagger: 0.14,
          scrollTrigger: {
            trigger: ".counter",
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        });

        // Ideas start scattered and are drawn into orbit.
        gsap
          .timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: {
              trigger: ".ideas",
              start: "top 85%",
              end: "center 50%",
              scrub: 0.6,
            },
          })
          .from(".ring-line", { scale: 1.8, autoAlpha: 0, stagger: 0.1 }, 0)
          .from(
            ".idea",
            {
              x: (_, el: HTMLElement) => (Number(el.dataset.x) - 50) * 7,
              y: (_, el: HTMLElement) => (Number(el.dataset.y) - 50) * 5,
              autoAlpha: 0,
              stagger: 0.06,
            },
            0,
          );

        // The feed scrolls with the page, then simply ends.
        gsap.from(".feed-track", {
          y: () => {
            const track = root.current?.querySelector<HTMLElement>(".feed-track");
            const view = root.current?.querySelector<HTMLElement>(".feed-window");
            return track && view ? track.offsetHeight - view.offsetHeight + 24 : 0;
          },
          ease: "none",
          scrollTrigger: {
            trigger: ".feed-window",
            start: "top 80%",
            end: "center 50%",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="principles"
      className="mx-auto w-full max-w-6xl scroll-mt-16 px-4 sm:px-8"
    >
      {PRINCIPLES.map(({ title, body, scene }) => (
        <div
          key={title}
          className="grid items-center gap-8 border-t py-16 md:grid-cols-2 md:gap-16 lg:py-28"
        >
          <div className="principle-copy">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              {title}
            </h2>
            <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground sm:text-lg">
              {body}
            </p>
          </div>
          <div
            aria-hidden
            className="h-80 overflow-hidden rounded-xl border bg-muted/40 select-none"
          >
            {scene}
          </div>
        </div>
      ))}
    </section>
  );
}
