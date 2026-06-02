"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Deep Dive", href: "#deepdive" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all border-b ${
        scrolled
          ? "bg-[#0D1117]/80 backdrop-blur border-[#30363D]"
          : "bg-[#0D1117] border-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="font-semibold text-[#F0F6FC]">
          S <span className="text-[#58A6FF]">Architect</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex gap-6 text-sm text-[#8B949E]">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#F0F6FC] transition"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Action */}
        <a
          href="https://github.com/Abdulsalamdev"
          target="_blank"
          className="text-sm px-3 py-1 border border-[#30363D] rounded-md hover:border-[#58A6FF] transition"
        >
          GitHub
        </a>
      </nav>
    </header>
  );
}