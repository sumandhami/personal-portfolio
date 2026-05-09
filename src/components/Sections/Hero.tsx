"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const distantTreesRef = useRef<HTMLDivElement>(null);
  const midTreesRef = useRef<HTMLDivElement>(null);
  const groundRef = useRef<HTMLDivElement>(null);
  const characterRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const bubble1Ref = useRef<HTMLDivElement>(null);
  const bubble2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isMobile || prefersReducedMotion) {
      gsap.fromTo(containerRef.current, { opacity: 0 }, { opacity: 1, duration: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      // Wave animation at start
      gsap.to(characterRef.current, {
        rotation: 15,
        yoyo: true,
        repeat: 3,
        duration: 0.2,
        ease: "power1.inOut",
        delay: 0.5
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=6000", // Longer scroll duration before About section appears
          pin: true,
          scrub: 1,
        }
      });

      // Horizontal parallax movement for background layers
      tl.to(skyRef.current, { xPercent: -15, ease: "none" }, 0)
        .to(distantTreesRef.current, { xPercent: -30, ease: "none" }, 0)
        .to(midTreesRef.current, { xPercent: -50, ease: "none" }, 0)
        .to(groundRef.current, { xPercent: -80, ease: "none" }, 0);

      // Bubble 1: Introduction
      tl.fromTo(bubble1Ref.current, 
        { opacity: 0, y: 10, scale: 0.9 }, 
        { opacity: 1, y: 0, scale: 1, duration: 0.05, ease: "back.out(1.7)" }, 
        0.05
      ).to(bubble1Ref.current, { opacity: 0, scale: 0.9, duration: 0.05 }, 0.25);

      // Bubble 2: Keep exploring
      tl.fromTo(bubble2Ref.current, 
        { opacity: 0, y: 10, scale: 0.9 }, 
        { opacity: 1, y: 0, scale: 1, duration: 0.05, ease: "back.out(1.7)" }, 
        0.35
      ).to(bubble2Ref.current, { opacity: 0, scale: 0.9, duration: 0.05 }, 0.65);

      // Portal opening and character falling
      tl.to(portalRef.current, { scale: 1, ease: "steps(8)", duration: 0.05 }, 0.85)
        .to(characterRef.current, { y: 150, scale: 0.5, opacity: 0, duration: 0.1, ease: "power2.in" }, 0.9)
        .to(portalRef.current, { scale: 0, ease: "steps(8)", duration: 0.05 }, 0.95);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[var(--spring-sky-start)] to-[var(--spring-sky-end)]"
    >
      {/* Parallax Backgrounds */}
      <div ref={skyRef} className="absolute top-0 left-0 w-[150%] h-full">
        {/* Sky placeholder patterns */}
        <div className="absolute top-20 left-[20%] w-64 h-32 bg-white/40 blur-2xl rounded-full"></div>
        <div className="absolute top-40 left-[60%] w-96 h-48 bg-white/30 blur-3xl rounded-full"></div>
      </div>
      
      <div ref={distantTreesRef} className="absolute bottom-24 left-0 w-[200%] h-48 flex items-end opacity-50">
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={`dt-${i}`} className="w-32 h-full bg-[#8fb3a5] shrink-0" style={{ borderTopLeftRadius: '100%', borderTopRightRadius: '100%', height: `${(50 + Math.abs(Math.sin(i * 1.5)) * 50).toFixed(0)}%` }}></div>
        ))}
      </div>

      <div ref={midTreesRef} className="absolute bottom-16 left-0 w-[300%] h-64 flex items-end">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={`mt-${i}`} className="w-48 h-full bg-[#5a8c75] shrink-0 drop-shadow-xl" style={{ borderTopLeftRadius: '50%', borderTopRightRadius: '50%', height: `${(40 + Math.abs(Math.sin(i * 1.2)) * 60).toFixed(0)}%` }}></div>
        ))}
      </div>

      <div ref={groundRef} className="absolute bottom-0 left-0 w-[400%] h-16 bg-[#a8d5ba]">
        <div className="w-full h-2 bg-[#8bc49f] mt-2"></div>
      </div>

      {/* Character Group - Positioned on the ground */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 md:mb-0">
        
        {/* Speech Bubble 1 */}
        <div ref={bubble1Ref} className="absolute bottom-full mb-6 w-72 text-center bg-white/90 backdrop-blur-sm text-black p-5 rounded-2xl shadow-2xl opacity-0 pointer-events-none border border-white/50">
          <p className="font-pixelify text-lg leading-snug">
            Hi, I'm Suman Dhami — Co-founder & BEI Student. Building seamless experiences from web to AI.
          </p>
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-t-[10px] border-t-white/90 border-r-[10px] border-r-transparent"></div>
        </div>

        {/* Speech Bubble 2 */}
        <div ref={bubble2Ref} className="absolute bottom-full mb-6 w-64 text-center bg-white/90 backdrop-blur-sm text-black p-5 rounded-2xl shadow-2xl opacity-0 pointer-events-none border border-white/50">
          <p className="font-pixelify text-lg leading-snug">
            Keep scrolling to explore my journey...
          </p>
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-t-[10px] border-t-white/90 border-r-[10px] border-r-transparent"></div>
        </div>

        {/* Character */}
        <div ref={characterRef} className="w-16 h-16 bg-[var(--spring-accent)] relative shadow-lg hidden md:block">
          {/* Walking Legs CSS Simulation */}
          <div className="absolute -bottom-3 left-2 w-3 h-3 bg-black/40 animate-bounce"></div>
          <div className="absolute -bottom-3 right-2 w-3 h-3 bg-black/40 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          
          {/* Eyes */}
          <div className="absolute top-4 left-3 w-2 h-2 bg-white rounded-full"></div>
          <div className="absolute top-4 right-3 w-2 h-2 bg-white rounded-full"></div>
          {/* Blush */}
          <div className="absolute top-7 left-1 w-2 h-1 bg-red-400/50 rounded-full"></div>
          <div className="absolute top-7 right-1 w-2 h-1 bg-red-400/50 rounded-full"></div>
        </div>

        {/* Portal (positioned directly beneath the character) */}
        <div ref={portalRef} className="absolute top-full -mt-2 w-24 h-6 bg-purple-600 rounded-[100%] scale-0 origin-center hidden md:block z-0">
          <div className="w-full h-full border-4 border-purple-300 rounded-[100%] animate-pulse opacity-80"></div>
        </div>
      </div>
      
      {/* Mobile Layout */}
      <div className="absolute inset-0 md:hidden flex flex-col items-center justify-center p-8 text-center bg-black/5 z-20">
        <div className="w-24 h-24 bg-[var(--spring-accent)] mb-8 shadow-xl relative">
          <div className="absolute top-6 left-5 w-3 h-3 bg-white rounded-full"></div>
          <div className="absolute top-6 right-5 w-3 h-3 bg-white rounded-full"></div>
        </div>
        <h1 className="font-pixelify text-5xl mb-4 text-[#2e3b2c] drop-shadow-md">Suman Dhami</h1>
        <p className="text-xl text-[#3d4d3b] font-medium drop-shadow-md max-w-sm">Co-founder & BEI Student.<br/>Building seamless experiences from web to AI.</p>
      </div>

    </section>
  );
}
