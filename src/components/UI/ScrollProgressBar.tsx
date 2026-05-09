"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [accent, setAccent] = useState("#FF85A1");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight * 2;
      const aboutHeight = window.innerHeight * 4;
      if (scrollY > aboutHeight) {
        setAccent("#FFA726"); // Golden Hour
      } else if (scrollY > heroHeight) {
        setAccent("#FFD700"); // Summer
      } else {
        setAccent("#FF85A1"); // Spring
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div
      style={{
        scaleX,
        backgroundColor: accent,
        transformOrigin: "0%",
      }}
      className="fixed top-0 left-0 right-0 h-1 z-50 transition-colors duration-500 ease-in-out"
    />
  );
}
