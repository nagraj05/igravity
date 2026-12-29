"use client";

import { useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SIGNUP_URL } from "@/constants/app-routes";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export default function ClosingSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(".horizon", {
          yPercent: 22,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.6,
          },
        });
        gsap.from(".closing-copy > *", {
          y: -32,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: "top 60%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative h-[42rem] max-h-[100svh] min-h-[32rem] overflow-hidden border-t"
    >
      <div className="closing-copy flex flex-col items-center px-4 pt-24 text-center">
        <h2 className="text-4xl font-bold tracking-tighter sm:text-6xl">
          Come a little closer.
        </h2>
        <div className="mt-8">
          <Button asChild size="lg" className="h-11">
            <Link href={SIGNUP_URL}>Sign up</Link>
          </Button>
        </div>
      </div>
      {/* Only the top of this circle shows, like a planet's horizon. */}
      <div className="absolute top-[60%] left-1/2 -translate-x-1/2">
        <div className="horizon size-[max(110rem,130vw)] rounded-full bg-primary" />
      </div>
    </section>
  );
}
