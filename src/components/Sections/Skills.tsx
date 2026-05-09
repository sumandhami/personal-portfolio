"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SKILLS = [
  { name: "React & TypeScript", color: "#61DAFB" },
  { name: "Node.js & Express", color: "#68A063" },
  { name: "Flutter", color: "#02569B" },
  { name: "Django", color: "#092E20" },
  { name: "PyTorch & CNN", color: "#EE4C2C" },
  { name: "LLM & RAG Systems", color: "#7C3AED" },
  { name: "Arduino & ESP32", color: "#00979D" },
];

const TREE_HEIGHTS = [65, 80, 55, 90, 70, 85, 60, 75, 50, 88, 72, 68];

const LIGHT_WIND = [
  { top: 15, width: 32 }, { top: 25, width: 24 }, { top: 38, width: 36 },
  { top: 48, width: 28 }, { top: 58, width: 20 }, { top: 68, width: 40 },
  { top: 78, width: 26 }, { top: 88, width: 34 },
];

const HEAVY_WIND = [
  { top: 10, width: 48 }, { top: 18, width: 56 }, { top: 27, width: 40 },
  { top: 35, width: 52 }, { top: 43, width: 44 }, { top: 52, width: 60 },
  { top: 60, width: 38 }, { top: 68, width: 50 }, { top: 76, width: 46 },
  { top: 85, width: 54 },
];

/* Deterministic per-card chaotic motion configs */
const CARD_ANIM = [
  { rot: [18, -12, 20, -8], yB: [-18, 22, -14, 8] },
  { rot: [-22, 15, -18, 10], yB: [12, -20, 16, -6] },
  { rot: [16, -20, 14, -16], yB: [-24, 14, -10, 18] },
  { rot: [-14, 24, -12, 18], yB: [20, -16, 22, -12] },
  { rot: [20, -16, 22, -6], yB: [-14, 26, -18, 10] },
  { rot: [-18, 12, -24, 14], yB: [16, -22, 12, -20] },
  { rot: [24, -10, 16, -22], yB: [-20, 18, -24, 14] },
];

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const characterRef = useRef<HTMLDivElement>(null);
  const dustRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const lightWindRef = useRef<HTMLDivElement>(null);
  const heavyWindRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const leftLegRef = useRef<HTMLDivElement>(null);
  const rightLegRef = useRef<HTMLDivElement>(null);
  const leftArmRef = useRef<HTMLDivElement>(null);
  const rightArmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isMobile || prefersReducedMotion) {
      const cards = sectionRef.current?.querySelectorAll(".skill-card-mobile");
      if (cards) {
        gsap.fromTo(cards,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } }
        );
      }
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const PIXEL_SHADOW = "inset -4px -4px 0px 0px rgba(0,0,0,0.2), inset 4px 4px 0px 0px rgba(255,255,255,0.2), 6px 6px 0px 0px rgba(0,0,0,0.15)";
      const glowShadow = (n: number) => `${PIXEL_SHADOW}, 0px 0px ${30*n}px ${8*n}px rgba(255,167,38,${n*0.9})`;

      /* ======= MAIN SCROLL TIMELINE ======= */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=8000",
          pin: true,
          scrub: 1,
        }
      });

      const lightStreaks = lightWindRef.current?.querySelectorAll(".wind-light");
      const heavyStreaks = heavyWindRef.current?.querySelectorAll(".wind-heavy");
      const cardEls = cardsContainerRef.current?.querySelectorAll(".skill-card");

      /* --- Initial character state: top-right, invisible --- */
      gsap.set(characterRef.current, { x: vw * 0.3, y: -(vh * 0.6), opacity: 0, rotation: 15 });

      /* ============================================ */
      /* PHASE 1: Light breeze + diagonal landing     */
      /* ============================================ */

      // 1a. Light wind streaks sweep (0.00 – 0.28)
      if (lightStreaks) {
        lightStreaks.forEach((el, i) => {
          tl.fromTo(el, { x: -150, opacity: 0 }, { x: vw + 300, opacity: 0.6, duration: 3, ease: "none" }, 0.01 + i * 0.025);
        });
      }

      // 1b. Character fades in (0.02)
      tl.to(characterRef.current, { opacity: 1, duration: 0.3, ease: "power1.in" }, 0.02);

      // 1c. Diagonal descent top-right → center landing (0.03 – 0.26)
      tl.to(characterRef.current, { x: 0, y: 0, rotation: 0, duration: 2.5, ease: "power1.inOut" }, 0.03);

      // 1d. Squash on impact (0.27 – 0.30)
      tl.to(characterRef.current, { scaleX: 1.3, scaleY: 0.7, duration: 0.12, ease: "steps(2)" }, 0.27)
        .to(characterRef.current, { scaleX: 1, scaleY: 1, duration: 0.12, ease: "steps(3)" }, 0.29);

      // 1e. Dust puff (0.27)
      tl.fromTo(dustRef.current, { scale: 0, opacity: 1 }, { scale: 2.5, opacity: 0, duration: 0.5, ease: "power2.out" }, 0.27);

      // 1f. Light wind fades (0.28)
      if (lightStreaks) {
        lightStreaks.forEach((el) => { tl.to(el, { opacity: 0, duration: 0.3 }, 0.28); });
      }

      // 1g. Title fade in (0.32)
      tl.fromTo(titleRef.current, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 0.32);

      /* ============================================ */
      /* PHASE 2: Heavy breeze + skill cards          */
      /* ============================================ */

      // 2a. Heavy wind streaks (0.38 – 0.90, two sweeps each)
      if (heavyStreaks) {
        heavyStreaks.forEach((el, i) => {
          const s = 0.38 + i * 0.018;
          tl.fromTo(el, { x: -200, opacity: 0 }, { x: vw + 400, opacity: 0.8, duration: 3.5, ease: "none" }, s);
          tl.fromTo(el, { x: -200, opacity: 0 }, { x: vw + 400, opacity: 0.7, duration: 3, ease: "none" }, s + 0.22);
        });
      }

      // 2b. Character leans into wind (0.38)
      tl.to(characterRef.current, { rotation: 12, duration: 0.3, ease: "power1.inOut" }, 0.38);

      // 2c. Walk cycle — alternating legs across card scroll range
      for (let i = 0; i < 14; i++) {
        const t = 0.40 + (i / 14) * 0.48;
        if (i % 2 === 0) {
          tl.to(leftLegRef.current, { y: -5, duration: 0.012, ease: "steps(2)" }, t);
          tl.to(rightLegRef.current, { y: 0, duration: 0.012, ease: "steps(2)" }, t);
        } else {
          tl.to(leftLegRef.current, { y: 0, duration: 0.012, ease: "steps(2)" }, t);
          tl.to(rightLegRef.current, { y: -5, duration: 0.012, ease: "steps(2)" }, t);
        }
      }

      // 2d. Skill cards blow in one by one (0.42 – 0.88)
      if (cardEls) {
        const cStart = 0.42;
        const cEnd = 0.88;
        const cDur = (cEnd - cStart) / cardEls.length;

        cardEls.forEach((el, i) => {
          const card = el as HTMLElement;
          const cfg = CARD_ANIM[i];
          const t0 = cStart + i * cDur;
          const seg = cDur / 4;

          gsap.set(card, { x: vw + 250, y: 0, rotation: 0, opacity: 0 });

          // Enter from right
          tl.to(card, { x: vw * 0.6, y: cfg.yB[0], rotation: cfg.rot[0], opacity: 1, duration: seg, ease: "power1.out" }, t0);
          // Approach center
          tl.to(card, { x: vw * 0.4, y: cfg.yB[1], rotation: cfg.rot[1], duration: seg, ease: "power1.inOut" }, t0 + seg);
          // Glow at center
          tl.to(card, { boxShadow: glowShadow(1), duration: seg * 0.4 }, t0 + seg * 1.3);
          // Past center
          tl.to(card, { x: vw * 0.15, y: cfg.yB[2], rotation: cfg.rot[2], duration: seg, ease: "power1.inOut" }, t0 + seg * 2);
          // Glow off
          tl.to(card, { boxShadow: PIXEL_SHADOW, duration: seg * 0.5 }, t0 + seg * 2.2);
          // Exit left
          tl.to(card, { x: -350, y: cfg.yB[3], rotation: cfg.rot[3], opacity: 0, duration: seg, ease: "power1.in" }, t0 + seg * 3);
        });
      }

      /* ============================================ */
      /* PHASE 3: Wind dies + celebration             */
      /* ============================================ */

      // 3a. Heavy wind fades
      if (heavyStreaks) {
        heavyStreaks.forEach((el) => { tl.to(el, { opacity: 0, duration: 0.3 }, 0.88); });
      }

      // 3b. Character straightens, legs reset
      tl.to(characterRef.current, { rotation: 0, duration: 0.3, ease: "power1.out" }, 0.90);
      tl.to(leftLegRef.current, { y: 0, duration: 0.08, ease: "steps(2)" }, 0.91);
      tl.to(rightLegRef.current, { y: 0, duration: 0.08, ease: "steps(2)" }, 0.91);

      // 3c. Arms-up celebration
      tl.to(leftArmRef.current, { rotation: 90, y: -10, duration: 0.12, ease: "steps(3)" }, 0.93);
      tl.to(rightArmRef.current, { rotation: -90, y: -10, duration: 0.12, ease: "steps(3)" }, 0.93);
      tl.to(characterRef.current, { y: -15, duration: 0.12, ease: "steps(3)" }, 0.95);
      tl.to(characterRef.current, { y: 0, duration: 0.12, ease: "steps(3)" }, 0.97);
      tl.to(leftArmRef.current, { rotation: 0, y: 0, duration: 0.12, ease: "steps(3)" }, 0.99);
      tl.to(rightArmRef.current, { rotation: 0, y: 0, duration: 0.12, ease: "steps(3)" }, 0.99);

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative w-full min-h-screen overflow-hidden"
      style={{ background: "linear-gradient(to bottom, var(--golden-sky-top), var(--golden-sky-bottom))" }}
    >
      {/* Atmospheric glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-[20%] w-[500px] h-[500px] bg-yellow-300/20 blur-[120px] rounded-full" />
        <div className="absolute top-1/3 left-[10%] w-[300px] h-[300px] bg-orange-300/15 blur-[100px] rounded-full" />
      </div>

      {/* Light Wind Streaks */}
      <div ref={lightWindRef} className="absolute inset-0 pointer-events-none z-20 hidden md:block">
        {LIGHT_WIND.map((p, i) => (
          <div key={`lw-${i}`} className="wind-light absolute" style={{ top: `${p.top}%`, left: "-80px", width: `${p.width}px`, height: "3px", backgroundColor: "rgba(255,255,255,0.7)", opacity: 0, borderRadius: "2px" }} />
        ))}
      </div>

      {/* Heavy Wind Streaks */}
      <div ref={heavyWindRef} className="absolute inset-0 pointer-events-none z-20 hidden md:block">
        {HEAVY_WIND.map((p, i) => (
          <div key={`hw-${i}`} className="wind-heavy absolute" style={{ top: `${p.top}%`, left: "-120px", width: `${p.width}px`, height: "4px", backgroundColor: "rgba(255,255,255,0.9)", opacity: 0, borderRadius: "2px" }} />
        ))}
      </div>

      {/* Silhouette Tree Line + Ground */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-[1]">
        <div className="absolute bottom-0 left-0 w-full h-12 bg-[var(--golden-ground)]">
          <div className="w-full h-2 bg-[#C4903A] mt-1" />
        </div>
        <div className="flex items-end justify-around w-full h-48">
          {TREE_HEIGHTS.map((h, i) => (
            <div key={`tree-${i}`} className="shrink-0" style={{ width: `${60 + (i % 3) * 20}px`, height: `${h}%`, backgroundColor: "var(--golden-tree)", borderTopLeftRadius: i % 2 === 0 ? "50%" : "40%", borderTopRightRadius: i % 2 === 0 ? "40%" : "50%" }} />
          ))}
        </div>
      </div>

      {/* ===== Desktop Content ===== */}
      <div className="relative z-10 flex flex-col items-center w-full h-screen">

        {/* Character — positioned at bottom-center on the ground (landing target) */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 hidden md:block" style={{ zIndex: 15 }}>
          <div ref={characterRef} className="w-16 h-16 bg-[var(--golden-accent)] relative shadow-2xl origin-bottom" style={{ opacity: 0 }}>
            {/* Eyes */}
            <div className="absolute top-4 left-3 w-2 h-2 bg-black/80 rounded-full" />
            <div className="absolute top-4 right-3 w-2 h-2 bg-black/80 rounded-full" />
            {/* Mouth */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-4 h-1.5 bg-black/80 rounded-full" />
            {/* Left Arm */}
            <div ref={leftArmRef} className="absolute -left-3 top-6 w-3 h-2 bg-[var(--golden-accent)] origin-right" style={{ boxShadow: "inset -1px -1px 0 rgba(0,0,0,0.2)" }} />
            {/* Right Arm */}
            <div ref={rightArmRef} className="absolute -right-3 top-6 w-3 h-2 bg-[var(--golden-accent)] origin-left" style={{ boxShadow: "inset 1px -1px 0 rgba(0,0,0,0.2)" }} />
            {/* Left Leg */}
            <div ref={leftLegRef} className="absolute -bottom-[6px] left-3 w-3 h-[6px] bg-black/60" />
            {/* Right Leg */}
            <div ref={rightLegRef} className="absolute -bottom-[6px] right-3 w-3 h-[6px] bg-black/60" />
          </div>
          {/* Dust puff */}
          <div ref={dustRef} className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-6 rounded-[100%] blur-sm" style={{ backgroundColor: "rgba(212,160,74,0.6)", opacity: 0 }} />
        </div>

        {/* Section Title */}
        <h2 ref={titleRef} className="font-pixelify text-4xl md:text-6xl text-[#3d2200] mt-auto mb-auto drop-shadow-sm" style={{ opacity: 0, position: "absolute", top: "35%", left: "50%", transform: "translateX(-50%)" }}>
          Skills
        </h2>

        {/* Desktop Cards Container — cards are positioned absolutely and animated individually */}
        <div ref={cardsContainerRef} className="absolute inset-0 overflow-hidden pointer-events-none hidden md:block" style={{ zIndex: 12 }}>
          {SKILLS.map((skill, i) => (
            <div
              key={i}
              className="skill-card skill-card-pixel absolute flex flex-col items-center justify-center p-6 bg-[#FFF3E0] pointer-events-auto"
              style={{ width: "200px", height: "180px", top: "50%", left: "0px", marginTop: "-90px", opacity: 0 }}
            >
              <div className="w-14 h-14 mb-4" style={{ backgroundColor: skill.color, boxShadow: "inset -2px -2px 0 rgba(0,0,0,0.3)" }} />
              <span className="font-pixelify text-base text-[#3d2200] text-center leading-tight">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ===== Mobile: Static Skill Cards ===== */}
      <div className="md:hidden flex flex-col items-center px-6 pt-20 pb-32">
        <h2 className="font-pixelify text-4xl text-[#3d2200] mb-10 drop-shadow-sm">Skills</h2>
        <div className="grid grid-cols-2 gap-4 w-full max-w-md mx-auto">
          {SKILLS.map((skill, i) => (
            <div key={i} className="skill-card-mobile skill-card-pixel flex flex-col items-center justify-center p-5 bg-[#FFF3E0]" style={{ opacity: 0 }}>
              <div className="w-10 h-10 mb-3" style={{ backgroundColor: skill.color, boxShadow: "inset -2px -2px 0 rgba(0,0,0,0.3)" }} />
              <span className="font-pixelify text-sm text-[#3d2200] text-center leading-tight">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
