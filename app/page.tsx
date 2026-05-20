"use client";

import Contact from "@/components/Contact";
import Projects from "@/components/Projects";
import BuildingScene from "@/components/BuildingScene";
import Services from "@/components/Services";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Home() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <main className="bg-black text-white overflow-hidden relative">

      <Navbar />

      {/* Mouse Glow */}
      <motion.div
        animate={{
          x: position.x - 200,
          y: position.y - 200,
        }}
        transition={{
          type: "spring",
          stiffness: 50,
          damping: 20,
        }}
        className="fixed top-0 left-0 rounded-full bg-orange-500/10 pointer-events-none z-0"
        style={{
          width: "400px",
          height: "400px",
          filter: "blur(120px)",
        }}
      />

      {/* HERO SECTION */}
      <section
  id="home"
  className="relative h-screen flex items-center justify-center overflow-hidden"
>
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-20">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
        </div>

        {/* Animated Glow */}
        <motion.div
          animate={{
            opacity: [0.4, 0.7, 0.4],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
          }}
          className="absolute bg-orange-500/20 rounded-full"
          style={{
            width: "700px",
            height: "700px",
            top: "-200px",
            filter: "blur(150px)",
          }}
        />

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4 }}
          className="relative z-10 text-center px-6"
        >

          <p className="tracking-[0.5em] text-orange-400 text-sm md:text-base mb-6">
            GOD&apos;S PLAN
          </p>

          <h1 className="text-6xl md:text-8xl font-black leading-tight">
            T.S.R BUILDERS
          </h1>

          <p className="mt-6 text-zinc-400 text-lg md:text-2xl max-w-3xl mx-auto">
            Construction • Real Estate • Revit Architecture • Interior Design
          </p>

          <a href="#projects">
            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="mt-10 border border-orange-400 px-8 py-4 rounded-full text-sm md:text-base hover:bg-orange-400 hover:text-black transition-all duration-500"
            >
              Explore Projects
            </motion.button>
          </a>

        </motion.div>

        {/* Bottom Fade */}
        <div
  className="absolute bottom-0 left-0 w-full"
  style={{
    height: "160px",
    background:
      "linear-gradient(to top, black, transparent)",
  }}
/>

      </section>

      {/* ABOUT SECTION */}
      <section
  id="about"
  className="min-h-screen bg-zinc-950 flex items-center justify-center px-6 relative"
>
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-5xl"
        >

          <p className="text-orange-400 tracking-[0.4em] mb-6">
            ABOUT US
          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight">
            BUILDING MODERN
            <br />
            ARCHITECTURAL EXPERIENCES
          </h2>

          <p className="mt-10 text-zinc-400 text-lg leading-8 max-w-3xl">
            T.S.R Builders specializes in luxury construction,
            real estate development, Revit architecture,
            3D planning, and premium interior design.
          </p>

        </motion.div>

      </section>
      <BuildingScene />
      <Projects />
    <Services />

    <Contact />
    </main>
  );
}