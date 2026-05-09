"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useScroll, useTransform } from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* Deterministic wind particle configs (avoids hydration mismatch) */
const WIND_PARTICLES = [
  { top: 12, width: 28 },
  { top: 22, width: 42 },
  { top: 35, width: 20 },
  { top: 45, width: 36 },
  { top: 55, width: 25 },
  { top: 65, width: 40 },
  { top: 75, width: 30 },
  { top: 85, width: 22 },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const characterRef = useRef<HTMLDivElement>(null);
  const dustRef = useRef<HTMLDivElement>(null);
  const cardsWrapperRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const windContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const treesY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isMobile || prefersReducedMotion) {
      gsap.fromTo(contentRef.current, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        }
      });
      return;
    }

    // Measure positions BEFORE any GSAP transforms (fromTo immediately applies from-values)
    let dropDistance = 300; 
    let jump1X = 350;
    let jump2X = 700;

    if (characterRef.current && card1Ref.current && card2Ref.current && card3Ref.current) {
      const charRect = characterRef.current.getBoundingClientRect();
      const card1Rect = card1Ref.current.getBoundingClientRect();
      // Drop distance = from character's bottom edge to card1's top edge
      dropDistance = card1Rect.top - charRect.bottom;
      console.log("[About] dropDistance calc:", { charBottom: charRect.bottom, card1Top: card1Rect.top, dropDistance });

      jump1X = card2Ref.current.offsetLeft - card1Ref.current.offsetLeft;
      jump2X = card3Ref.current.offsetLeft - card1Ref.current.offsetLeft;
    }

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(contentRef);
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%", // Start when well into view to show fall
          toggleActions: "play none none reverse"
        }
      });

      tl.fromTo(characterRef.current, 
        { y: -300, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "bounce.out" }
      )
      .fromTo(dustRef.current,
        { scale: 0, opacity: 1 },
        { scale: 2.5, opacity: 0, duration: 0.5, ease: "power2.out" },
        "-=0.2"
      )
      .fromTo(q(".anim-item"), 
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "power2.out" },
        "-=0.3"
      );

      // Horizontal Scroll & Bounce Sequence
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=5000", // Extended for breeze transition
          pin: true,
          scrub: 1
        }
      });

      // 1. Move cards left to align with center
      scrollTl.to(cardsWrapperRef.current, {
        x: () => {
          if (window.innerWidth < 768) return 0;
          const wrapper = cardsWrapperRef.current;
          if (!wrapper || !card1Ref.current) return 0;
          return (wrapper.offsetWidth / 2) - (card1Ref.current.offsetLeft + card1Ref.current.offsetWidth / 2);
        },
        ease: "none",
        duration: 2
      });

      const glowOn = "0px 0px 40px 10px rgba(255, 215, 0, 0.8)";
      const glowOff = "0px 0px 0px 0px rgba(255, 215, 0, 0)";

      // 2. Drop character onto Card 1
      scrollTl.to(characterRef.current, { y: dropDistance, ease: "power2.in", duration: 0.5 })
        .to(card1Ref.current, { boxShadow: glowOn, duration: 0.2 }) // Glows ONLY after landing
        .to(card1Ref.current, { boxShadow: glowOff, duration: 0.5 }); // Glow fades before jumping

      // 3. Jump to Card 2
      scrollTl.add("jump1")
        .to(characterRef.current, { x: jump1X, rotation: 180, ease: "none", duration: 1 }, "jump1")
        .to(characterRef.current, { y: dropDistance - 150, ease: "power1.out", duration: 0.5 }, "jump1")
        .to(characterRef.current, { y: dropDistance, ease: "power1.in", duration: 0.5 }, "jump1+=0.5")
        .to(card2Ref.current, { boxShadow: glowOn, duration: 0.2 }, "jump1+=1")
        .to(card2Ref.current, { boxShadow: glowOff, duration: 0.5 });

      // 4. Jump to Card 3
      scrollTl.add("jump2")
        .to(characterRef.current, { x: jump2X, rotation: 360, ease: "none", duration: 1 }, "jump2")
        .to(characterRef.current, { y: dropDistance - 150, ease: "power1.out", duration: 0.5 }, "jump2")
        .to(characterRef.current, { y: dropDistance, ease: "power1.in", duration: 0.5 }, "jump2+=0.5")
        .to(card3Ref.current, { boxShadow: glowOn, duration: 0.2 }, "jump2+=1")
        .to(card3Ref.current, { boxShadow: glowOff, duration: 0.5 });

      // ======= TASK 1: Final bounce up from Card 3 =======
      scrollTl.to(characterRef.current, {
        y: dropDistance - 200,
        ease: "power2.out",
        duration: 0.6
      });

      // ======= TASK 2: Breeze Transition =======
      scrollTl.add("breeze");

      // Wind particles sweep across screen
      const windEls = windContainerRef.current?.querySelectorAll(".wind-particle");
      if (windEls) {
        windEls.forEach((el, i) => {
          scrollTl.fromTo(el,
            { x: -100, opacity: 0 },
            {
              x: window.innerWidth + 200,
              opacity: 0.7,
              duration: 2,
              ease: "none",
            },
            `breeze+=${i * 0.15}`
          );
        });
      }

      // Character diagonal glide: from right (jump2X) toward center (x:0) while descending
      scrollTl.to(characterRef.current, {
        x: 0,
        y: dropDistance + window.innerHeight * 0.6,
        rotation: 400,
        ease: "power1.inOut",
        duration: 2.5
      }, "breeze");

      // Fade character out as it exits
      scrollTl.to(characterRef.current, {
        opacity: 0,
        duration: 0.5
      }, "breeze+=2");

      // Fade wind particles out toward end
      if (windEls) {
        windEls.forEach((el) => {
          scrollTl.to(el, { opacity: 0, duration: 0.4 }, "breeze+=1.8");
        });
      }

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative w-full min-h-screen overflow-hidden bg-gradient-to-b from-[var(--summer-sky-start)] to-[var(--summer-sky-end)] py-32 md:py-48"
    >
      {/* Background Parallax Layers */}
      <motion.div style={{ y: skyY }} className="absolute inset-0 pointer-events-none opacity-50">
        <div className="absolute top-20 left-10 w-96 h-96 bg-yellow-200/40 blur-[100px] rounded-full"></div>
      </motion.div>

      <motion.div style={{ y: treesY }} className="absolute bottom-0 left-0 w-full h-1/3 pointer-events-none flex justify-around items-end opacity-60">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={`st-${i}`} className="w-64 h-full bg-[#9ccc65] shrink-0" style={{ borderTopLeftRadius: '100%', borderTopRightRadius: '100%', height: `${(60 + Math.abs(Math.sin(i * 1.5)) * 40).toFixed(0)}%` }}></div>
        ))}
      </motion.div>

      {/* Wind Particles (hidden until breeze phase) */}
      <div ref={windContainerRef} className="absolute inset-0 pointer-events-none z-20 hidden md:block">
        {WIND_PARTICLES.map((p, i) => (
          <div
            key={`wind-${i}`}
            className="wind-particle absolute"
            style={{
              top: `${p.top}%`,
              left: '-60px',
              width: `${p.width}px`,
              height: '3px',
              backgroundColor: 'rgba(255, 255, 255, 0.8)',
              opacity: 0,
              borderRadius: '1px',
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col items-center">
        
        {/* Character Landing Area */}
        <div className="relative mb-20 hidden md:flex justify-center w-full h-16">
          <div ref={characterRef} className="w-16 h-16 bg-[var(--summer-accent)] relative z-10 shadow-2xl origin-center">
            {/* Eyes */}
            <div className="absolute top-4 left-3 w-2 h-2 bg-black/80 rounded-full"></div>
            <div className="absolute top-4 right-3 w-2 h-2 bg-black/80 rounded-full"></div>
            {/* Mouth */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-4 h-1.5 bg-black/80 rounded-full"></div>
          </div>
          
          <div ref={dustRef} className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-white/80 rounded-[100%] blur-sm"></div>
        </div>

        {/* Bio Text & Stats */}
        <div ref={contentRef} className="text-center w-full">
          <h2 className="anim-item font-pixelify text-4xl md:text-5xl text-[#2e3b2c] mb-10 inline-block px-8 py-2 bg-white/30 backdrop-blur-md rounded-2xl border border-white/50 shadow-sm">
            Early Summer
          </h2>
          
          <p className="anim-item text-xl md:text-3xl text-[#3d4d3b] leading-relaxed max-w-4xl mx-auto font-medium mb-16">
            I'm a passionate tech entrepreneur combining full-stack development with AI innovation. 
            Co-founded AlpineRoot Technologies. Currently building an AI Agricultural Robot as my final year project.
          </p>

          <div ref={cardsWrapperRef} className="w-full relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { label: "Projects", value: "4+", ref: card1Ref },
                { label: "Certifications", value: "3", ref: card2Ref },
                { label: "Company", value: "1", ref: card3Ref }
              ].map((stat, i) => (
                <div ref={stat.ref} key={i} className="anim-item bg-white/40 backdrop-blur-lg p-8 rounded-3xl border border-white/60 shadow-xl hover:-translate-y-2 transition-transform duration-300 transform-gpu">
                  <div className="font-pixelify text-6xl text-amber-600 mb-4 drop-shadow-sm">{stat.value}</div>
                  <div className="text-lg font-bold text-[#2e3b2c] tracking-wider uppercase">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
