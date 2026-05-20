"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/20 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}
        <div>
          <h1 className="text-2xl font-black tracking-widest text-orange-400">
            T.S.R
          </h1>
        </div>

        {/* Links */}
        <div className="hidden md:flex gap-10 text-sm tracking-wide text-zinc-300">
          <a href="#" className="hover:text-orange-400 transition">
            Home
          </a>

          <a href="#" className="hover:text-orange-400 transition">
            Projects
          </a>

          <a href="#" className="hover:text-orange-400 transition">
            Services
          </a>

          <a href="#" className="hover:text-orange-400 transition">
            About
          </a>

          <a href="#" className="hover:text-orange-400 transition">
            Contact
          </a>
        </div>

      </div>
    </motion.nav>
  );
}