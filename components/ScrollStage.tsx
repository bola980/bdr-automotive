"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* One pinned 100svh stage: six photos + six headline overlays share the
   frame. The photo is the visual; the headline sits on its lower area,
   in front of it, and MOVES with the scroll — never a separate text zone
   underneath. This is the hard lesson from the CRUMB & MELT build:
   text and visual must interact in the same frame, and the words must
   move, not just fade. */

export type Shot = {
  src: string;
  alt: string;
  /** base zoom for this moment (1 = full frame; >1 = tighter crop) */
  scale: number;
  /** focal point for the zoom */
  origin: string;
};

const SHOTS: Shot[] = [
  // basePath is /bdr-automotive and next/image with unoptimized:true
  // renders src verbatim (no basePath prepended), so the paths must
  // carry the basePath themselves — root-absolute /images/*.webp 404s
  // on GitHub Pages (the images live under /bdr-automotive/images/).
  { src: "/bdr-automotive/images/hero.webp", alt: "Silver SUV on a lift in the BDR shop", scale: 1.0, origin: "50% 42%" },
  { src: "/bdr-automotive/images/inspect.webp", alt: "Technician inspecting a brake disc with a flashlight", scale: 1.0, origin: "50% 50%" },
  { src: "/bdr-automotive/images/inspect.webp", alt: "Close on the brake disc being inspected", scale: 1.18, origin: "30% 62%" },
  { src: "/bdr-automotive/images/hero.webp", alt: "The car waiting in the bay", scale: 1.14, origin: "50% 45%" },
  { src: "/bdr-automotive/images/work.webp", alt: "New brake rotor being fitted", scale: 1.0, origin: "50% 50%" },
  { src: "/bdr-automotive/images/road.webp", alt: "The SUV back on the road at dusk", scale: 1.0, origin: "50% 55%" },
];

const STEP_LABELS: [number, string, string][] = [
  [0, "01", "BRING IT IN"],
  [0.19, "02", "THE LOOK-OVER"],
  [0.39, "03", "PLAIN ENGLISH"],
  [0.59, "04", "YOUR CALL"],
  [0.79, "05", "THE WORK"],
  [0.99, "06", "BACK ON THE ROAD"],
];

export default function ScrollStage({
  children,
}: {
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stepNumRef = useRef<HTMLElement>(null);
  const stepNameRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const isDesktop = window.innerWidth > 900;

    const gsapCtx = gsap.context(() => {
      const shots = gsap.utils.toArray<HTMLElement>(".seq-shot", container);
      const overlays = gsap.utils.toArray<HTMLElement>(
        ".seq-overlay",
        container
      );

      // Shot 0 visible at load; the rest cross-fade in on the timeline.
      gsap.set(shots, { autoAlpha: 0 });
      if (shots[0]) gsap.set(shots[0], { autoAlpha: 1 });
      // Base zoom per shot (tighter crops for the reused images).
      shots.forEach((shot, i) => {
        gsap.set(shot, {
          scale: SHOTS[i].scale,
          transformOrigin: SHOTS[i].origin,
        });
      });

      // Only the hero overlay is visible at load.
      gsap.set(overlays, { autoAlpha: 0 });
      if (overlays[0]) gsap.set(overlays[0], { autoAlpha: 1 });

      let currentStep = 0;
      const updateStep = (progress: number) => {
        let s = 0;
        for (let i = 0; i < STEP_LABELS.length; i++) {
          if (progress >= STEP_LABELS[i][0]) s = i;
        }
        if (s !== currentStep) {
          currentStep = s;
          if (stepNumRef.current)
            stepNumRef.current.textContent = STEP_LABELS[s][1];
          if (stepNameRef.current)
            stepNameRef.current.textContent = STEP_LABELS[s][2];
        }
      };

      // ONE timeline: the photo dissolves and every headline tween live
      // here, so a headline lands exactly when its photo lands. Six
      // equal beats (0, 0.2, 0.4, 0.6, 0.8, 1.0) — there is no video
      // with landing frames here, so each moment gets the same scroll.
      // The 0.2 tail after the last label is the reveal hold (photo 6
      // and headline 6 stay fully visible so the CTA can be read).
      // The step thresholds are in timeline TIME units (label positions
      // 0–1.0s; each threshold is its headline's fade-in midpoint,
      // label − 0.01). tl.progress() is time / total duration (1.2s
      // with the reveal hold), so feeding progress() made the counter
      // lag a full beat behind the headline. Drive it from tl.time().
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "+=600%",
          pin: true,
          anticipatePin: 1,
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
        onUpdate: () => updateStep(tl.time()),
      });

      const LABELS = ["bring", "look", "explain", "go", "fixed", "road"];
      LABELS.forEach((name, i) => tl.addLabel(name, i * 0.2));

      // Photos: a cross-dissolve centred on each label (incoming fades
      // in while the outgoing fades out, 0.06 each) + a slow zoom while
      // the photo is live, so the visual never sits still. A dissolve is
      // right for photos; the no-overlap rule applies to the HEADLINES
      // (two legible headlines at once was the live-verified regression),
      // not to the pictures.
      for (let i = 1; i < SHOTS.length; i++) {
        const at = `${LABELS[i]}-=0.03`;
        tl.to(shots[i], { autoAlpha: 1, duration: 0.06 }, at);
        tl.to(shots[i - 1], { autoAlpha: 0, duration: 0.06 }, at);
        // Slow zoom on the incoming photo across its beat.
        tl.to(
          shots[i],
          {
            scale: SHOTS[i].scale + 0.05,
            duration: 0.2,
            ease: "none",
          },
          LABELS[i]
        );
      }
      // Hero photo also breathes during the first beat.
      tl.to(
        shots[0],
        { scale: SHOTS[0].scale + 0.05, duration: 0.2, ease: "none" },
        "bring"
      );

      // Headlines: SEQUENTIAL swap, zero overlap, in the exact same
      // slot. The outgoing fades to 0 (0.02) and the incoming starts
      // fading in the instant the fade-out ends — never two legible
      // headlines at once. Each fade-in ENDS exactly on its label, so
      // the headline is at full opacity the moment its photo lands.
      // MOTION: the headlines MOVE, not just fade — each entrance
      // slides up and scales 0.95→1, each exit slides up slightly and
      // shrinks, so the text moves with the scroll as its moment lands.
      // Mobile gets the bigger slide (36px); desktop keeps a smaller
      // rise (16px). Only transform + opacity are animated, never layout.
      const isMobile = !isDesktop;
      const fadeIn = (el: HTMLElement, at: string, dur: number) =>
        tl.fromTo(
          el,
          isMobile
            ? { autoAlpha: 0, y: 36, scale: 0.95 }
            : { autoAlpha: 0, y: 16 },
          isMobile
            ? { autoAlpha: 1, y: 0, scale: 1, duration: dur }
            : { autoAlpha: 1, y: 0, duration: dur },
          at
        );
      const fadeOut = (el: HTMLElement, at: string, dur: number) =>
        tl.to(
          el,
          isMobile
            ? { autoAlpha: 0, y: -16, scale: 0.98, duration: dur }
            : { autoAlpha: 0, duration: dur },
          at
        );

      // Fade-out ends exactly where the next fade-in starts:
      // fadeOut at label-0.04 (dur 0.02) ends at label-0.02 = fadeIn start.
      for (let i = 0; i < overlays.length; i++) {
        if (i > 0) fadeIn(overlays[i], `${LABELS[i]}-=0.02`, 0.02);
        if (i < overlays.length - 1)
          fadeOut(overlays[i], `${LABELS[i + 1]}-=0.04`, 0.02);
      }

      // Reveal hold.
      tl.to({}, { duration: 0.2 }, 1);
    }, container);

    if (document.fonts) {
      document.fonts.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
    }

    return () => {
      gsapCtx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} id="story" className="seq-runway relative w-full">
      {/* One pinned 100svh stage: photos + all six headline overlays
          share the frame. Text never scrolls, so it can never cross the
          visual. */}
      <div className="seq-stage">
        {SHOTS.map((shot, i) => (
          <div key={i} className="seq-shot" aria-hidden="true">
            <Image
              src={shot.src}
              alt={shot.alt}
              fill
              sizes="100vw"
              priority={i === 0}
            />
          </div>
        ))}
        <div className="seq-scrim" aria-hidden="true" />
        {/* Single step indicator for the whole stage — its text is driven
            by the timeline playhead, never two labels at once. */}
        <span className="seq-step" aria-hidden="true">
          <b ref={stepNumRef}>01</b> / 06 —{" "}
          <span ref={stepNameRef}>BRING IT IN</span>
        </span>
        {children}
      </div>
    </div>
  );
}
