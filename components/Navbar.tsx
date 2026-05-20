"use client";

const navItems = [
  {
    name: "Home",
    link: "#home",
  },
  {
    name: "Projects",
    link: "#projects",
  },
  {
    name: "Services",
    link: "#services",
  },
  {
    name: "About",
    link: "#about",
  },
  {
    name: "Contact",
    link: "#contact",
  },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-center gap-16">

        {navItems.map((item, index) => (
          <a
            key={index}
            href={item.link}
            className="text-white/80 hover:text-orange-400 transition duration-300 text-lg"
          >
            {item.name}
          </a>
        ))}

      </div>

    </nav>
  );
}