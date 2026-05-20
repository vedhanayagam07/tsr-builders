"use client";

import { motion } from "framer-motion";

const services = [ {
    title: "Real Estate",
    desc: "Modern property development and investment opportunities.",
  },
  {
    title: "Construction",
    desc: "Premium residential and commercial construction solutions.",
  },
  {
    title: "Interior Design",
    desc: "Luxury interior experiences with modern aesthetics.",
  },
  {
    title: "Revit Architecture",
    desc: "Advanced architectural visualization and planning systems.",
  },
 
];

export default function Services() {
  return (
    <section
  id="services"
  className="min-h-screen bg-black px-6 py-32 relative overflow-hidden"
>
      {/* Section Heading */}
      <div className="max-w-7xl mx-auto mb-24">

        <p className="text-orange-400 tracking-[0.4em] mb-6">
          SERVICES
        </p>

        <h2 className="text-5xl md:text-7xl font-black leading-tight">
          WHAT WE
          <br />
          CREATE
        </h2>

      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">

        {services.map((service, index) => (
          <motion.div
            key={index}
            whileHover={{
              y: -10,
              scale: 1.02,
            }}
            transition={{
              duration: 0.4,
            }}
            className="relative border border-white/10 bg-white/5 backdrop-blur-md rounded-3xl p-10 overflow-hidden group"
          >

            {/* Glow */}
            <div className="absolute inset-0 bg-orange-500/0 group-hover:bg-orange-500/10 transition duration-500" />

            {/* Content */}
            <div className="relative z-10">

              <h3 className="text-3xl font-bold mb-6">
                {service.title}
              </h3>

              <p className="text-zinc-400 leading-8 text-lg">
                {service.desc}
              </p>

            </div>

          </motion.div>
        ))}

      </div>

    </section>
  );
}