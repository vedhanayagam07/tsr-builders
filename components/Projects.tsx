"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Luxury Villa",
    category: "Residential Architecture",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Modern Tower",
    category: "Commercial Construction",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Interior Concept",
    category: "Luxury Interior Design",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop",
  },
];

export default function Projects() {
  return (
    <section
  id="projects"
  className="bg-black py-32 px-6 relative overflow-hidden"
>
      {/* Heading */}
      <div className="max-w-7xl mx-auto mb-24">

        <p className="text-orange-400 tracking-[0.4em] mb-6">
          PROJECTS
        </p>

        <h2 className="text-5xl md:text-7xl font-black leading-tight text-white">
          FEATURED
          <br />
          WORKS
        </h2>

      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">

        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{
              y: -10,
            }}
            transition={{
              duration: 0.4,
            }}
            className="relative h-125 rounded-3xl overflow-hidden group cursor-pointer"
          >

            {/* Image */}
            <motion.img
              whileHover={{
                scale: 1.08,
              }}
              transition={{
                duration: 0.8,
              }}
              src={project.image}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition duration-500" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 p-8 z-10">

              <p className="text-orange-400 tracking-[0.3em] text-sm mb-3">
                {project.category}
              </p>

              <h3 className="text-3xl font-bold text-white">
                {project.title}
              </h3>

            </div>

          </motion.div>
        ))}

      </div>

    </section>
  );
}