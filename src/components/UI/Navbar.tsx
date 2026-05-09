"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("spring");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight * 2; 
      const aboutHeight = window.innerHeight * 4; // Hero pin + About pin (~5000)
      if (scrollY > aboutHeight) {
        setActiveSection("golden");
      } else if (scrollY > heroHeight) {
        setActiveSection("summer");
      } else {
        setActiveSection("spring");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 p-6 flex justify-between items-center z-40 pointer-events-none text-[var(--text-color)]">
      <div className="font-pixelify text-2xl tracking-widest font-bold pointer-events-auto cursor-pointer">
        SD
      </div>
      
      <div className="flex gap-4 pointer-events-auto items-center">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="relative w-3 h-3 rounded-full transition-colors duration-300"
          style={{ backgroundColor: activeSection === "spring" ? "var(--spring-accent)" : "#cbd5e1" }}
          aria-label="Spring Dawn Section"
        >
          {activeSection === "spring" && (
            <motion.div 
              layoutId="nav-indicator"
              className="absolute -inset-1 rounded-full border border-current opacity-50"
              style={{ borderColor: "var(--spring-accent)" }}
            />
          )}
        </button>
        <button 
          onClick={() => {
            const about = document.getElementById("about");
            if (about) about.scrollIntoView({ behavior: "smooth" });
          }}
          className="relative w-3 h-3 rounded-full transition-colors duration-300"
          style={{ backgroundColor: activeSection === "summer" ? "var(--summer-accent)" : "#cbd5e1" }}
          aria-label="Early Summer Section"
        >
          {activeSection === "summer" && (
            <motion.div 
              layoutId="nav-indicator"
              className="absolute -inset-1 rounded-full border border-current opacity-50"
              style={{ borderColor: "var(--summer-accent)" }}
            />
          )}
        </button>
        <button 
          onClick={() => {
            const skills = document.getElementById("skills");
            if (skills) skills.scrollIntoView({ behavior: "smooth" });
          }}
          className="relative w-3 h-3 rounded-full transition-colors duration-300"
          style={{ backgroundColor: activeSection === "golden" ? "var(--golden-accent)" : "#cbd5e1" }}
          aria-label="Golden Hour Skills Section"
        >
          {activeSection === "golden" && (
            <motion.div 
              layoutId="nav-indicator"
              className="absolute -inset-1 rounded-full border border-current opacity-50"
              style={{ borderColor: "var(--golden-accent)" }}
            />
          )}
        </button>
      </div>
    </nav>
  );
}
