
"use client";

import { useState } from "react";
import { FileText, Menu, X, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-50 border-b-2 border-black bg-[#F8F0D5]/95 backdrop-blur-md">

      {/* NAVBAR CONTENT */}

      <div className="mx-auto flex min-h-[76px] w-full max-w-[1400px] items-center justify-between gap-4 px-6">

        {/* BRAND */}
        <a
          href="#about"
          onClick={() => setMenuOpen(false)}
          className="brand shrink-0 text-xl font-black tracking-tight sm:text-2xl"
        >
          Vimaleswar A<span>.</span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-link text-[15px] font-bold"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* DESKTOP RIGHT SIDE BUTTONS */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="brutal-button header-resume"
            style={{ backgroundColor: "#FFFDF5" }}
          >
            <FileText size={17} />
            Resume
          </a>

          <a
            href="https://github.com/VimaleswarA"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="social-button"
          >
            <FaGithub size={23} />
          </a>

          <a
            href="https://linkedin.com/in/vimaleswar24"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="social-button"
          >
            <FaLinkedin size={22} />
          </a>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-black bg-[#FFFDF5] shadow-[3px_3px_0_#171717] transition-transform active:translate-y-0.5 active:shadow-none lg:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

      </div>

      {/* MOBILE MENU PANEL */}
      {menuOpen && (
        <div className="border-t-2 border-black bg-[#F8F0D5] px-5 py-5 sm:px-6 lg:hidden">

          {/* NAVIGATION LINKS */}
          <nav className="grid grid-cols-2 gap-3">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-2 border-black bg-[#FFFDF5] px-3 py-3 text-sm font-bold shadow-[3px_3px_0_#171717] transition-transform hover:-translate-y-0.5"
              >
                {item.label}
                <ArrowUpRight size={15} />
              </a>
            ))}
          </nav>

          {/* RESUME AND SOCIAL LINKS */}
          <div className="mt-5 grid grid-cols-3 gap-3">

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 border-2 border-black bg-[#FFFDF5] px-2 py-3 text-xs font-black shadow-[3px_3px_0_#171717]"
            >
              <FileText size={16} />
              Resume
            </a>

            <a
              href="https://github.com/VimaleswarA"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex items-center justify-center gap-2 border-2 border-black bg-[#FFFDF5] px-2 py-3 text-xs font-black shadow-[3px_3px_0_#171717]"
            >
              <FaGithub size={19} />
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/vimaleswar24"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex items-center justify-center gap-2 border-2 border-black bg-[#FFFDF5] px-2 py-3 text-xs font-black shadow-[3px_3px_0_#171717]"
            >
              <FaLinkedin size={18} />
              LinkedIn
            </a>

          </div>
        </div>
      )}

    </header>
  );
}
