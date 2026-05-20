"use client";

import { motion } from "framer-motion";

const branches = [
  {
    city: "Tuticorin",
    address: "P&T Colony, Tuticorin, Tamil Nadu",
    phone: "+91 96777 23589",
  },
  {
    city: "Tirunelveli",
    address: "KTC Nagar, Tirunelveli, Tamil Nadu",
    phone: "+91 96777 23589",
  },
  {
    city: "Madurai",
    address: "Othakadai, Madurai, Tamil Nadu",
    phone: "+91 99948 26589",
  },
];

export default function Contact() {
  return (
    <section
  id="contact"
  className="relative bg-zinc-950 py-32 px-6 overflow-hidden"
>
      {/* Background Glow */}
      <div
        className="absolute top-0 right-0 rounded-full bg-orange-500/10 blur-3xl"
        style={{
          width: "500px",
          height: "500px",
        }}
      />

      {/* Heading */}
      <div className="max-w-7xl mx-auto mb-24">

        <p className="text-orange-400 tracking-[0.4em] mb-6">
          CONTACT
        </p>

        <h2 className="text-5xl md:text-7xl font-black leading-tight text-white">
          OUR OFFICES
          <br />
          & BRANCHES
        </h2>

      </div>

      {/* Branch Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {branches.map((branch, index) => (
          <motion.div
            key={index}
            whileHover={{
              y: -10,
            }}
            transition={{
              duration: 0.4,
            }}
            className="border border-white/10 bg-white/5 backdrop-blur-md rounded-3xl p-8 relative overflow-hidden"
          >

            {/* Glow */}
            <div className="absolute inset-0 bg-orange-500/0 hover:bg-orange-500/10 transition duration-500" />

            {/* Content */}
            <div className="relative z-10">

              <h3 className="text-3xl font-bold mb-6 text-white">
                {branch.city}
              </h3>

              <p className="text-zinc-400 leading-8 mb-6">
                {branch.address}
              </p>

              <p className="text-orange-400 mb-8">
                {branch.phone}
              </p>

              {/* Buttons */}
              <div className="flex gap-4">

                <button className="border border-orange-400 px-5 py-3 rounded-full hover:bg-orange-400 hover:text-black transition">
                  Call
                </button>

                <button className="border border-white/20 px-5 py-3 rounded-full hover:bg-white hover:text-black transition">
                  Map
                </button>

              </div>

            </div>

          </motion.div>
        ))}

      </div>

      {/* Contact Form */}
      <div className="max-w-4xl mx-auto mt-32">

        <div className="border border-white/10 bg-white/5 backdrop-blur-md rounded-3xl p-10">

          <h3 className="text-4xl font-bold mb-10 text-white">
            Start Your Project
          </h3>

          <div className="grid md:grid-cols-2 gap-6">

            <input
              type="text"
              placeholder="Your Name"
              className="bg-black/40 border border-white/10 rounded-2xl px-6 py-4 outline-none text-white"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="bg-black/40 border border-white/10 rounded-2xl px-6 py-4 outline-none text-white"
            />

          </div>

          <textarea
            placeholder="Tell us about your project..."
            rows={6}
            className="w-full mt-6 bg-black/40 border border-white/10 rounded-2xl px-6 py-4 outline-none text-white"
          />

          <button className="mt-8 border border-orange-400 px-8 py-4 rounded-full hover:bg-orange-400 hover:text-black transition-all duration-500">
            Send Inquiry
          </button>

        </div>

      </div>

    </section>
  );
}