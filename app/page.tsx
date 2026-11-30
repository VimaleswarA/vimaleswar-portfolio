
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown, Sparkles, FileText} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.71.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.11 5.51.4.35.75 1.03.75 2.08V22c0 .29.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="22"
        height="22"
        rx="5"
        fill="#171717"
      />
      <path
        fill="#F8F0D5"
        d="M6 9h3v9H6V9Zm1.5-4.5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5ZM11 9h2.9v1.23h.04c.4-.75 1.37-1.53 2.82-1.53 3.01 0 3.57 1.98 3.57 4.55V18h-3v-4.2c0-1.1-.02-2.52-1.55-2.52-1.55 0-1.79 1.2-1.79 2.45V18H11V9Z"
      />
    </svg>
  );
}

const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <main className="portfolio-page min-h-screen overflow-hidden text-[#171717]">

      {/* NAVIGATION */}
      <header className="site-header sticky top-0 z-50 border-b-2 border-black bg-[#F8F0D5]/95 backdrop-blur-md">
        <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-6 px-6 lg:px-12">

          <a href="#" className="brand text-2xl font-black tracking-tight">
            Vimaleswar A<span>.</span>
          </a>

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

          <div className="flex items-center gap-3">

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="brutal-button header-resume"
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
        </div>
      </header>

      {/* HERO */}
      <section className="hero-section relative mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-16 lg:min-h-[820px] lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:py-16">

        {/* DECORATIVE SHAPES */}
        <div className="hero-decoration decoration-one" />
        <div className="hero-decoration decoration-two" />

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10"
        >
          <div className="mb-9 inline-flex items-center gap-3 border-2 border-black bg-white px-4 py-3 shadow-[5px_5px_0_#171717]">
            <span className="h-3 w-3 rounded-full bg-[#D94368]" />
            <span className="text-xs font-black tracking-wider">
              GENERATIVE AI & ML ENGINEER
            </span>
          </div>

          <p className="mb-3 text-lg font-bold text-[#55504A]">
            Hello, I'm Vimaleswar.
          </p>

          <h1 className="hero-heading max-w-[760px] text-[64px] font-black leading-[0.98] tracking-[-0.065em] sm:text-[78px] xl:text-[92px]">
            I build
            <br />
            <span className="highlight-heading">intelligent AI</span>
            <br />
            systems for
            <br />
            real problems<span className="text-[#D94368]">.</span>
          </h1>

          <p className="mt-8 max-w-[540px] text-lg leading-8 text-[#514D46] sm:text-xl">
            I work at the intersection of Generative AI, Machine Learning,
            NLP and Large Language Models - turning research ideas into
            useful, real-world applications.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#777067]">
              Explore my world
            </span>
            <ArrowDown size={17} />
            <span className="h-px w-12 bg-black/30" />
            <span className="text-sm font-semibold">
              AI · Research · Engineering
            </span>
          </div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, x: 40, rotate: 2 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative z-10 mx-auto w-full max-w-[570px]"
        >

            <motion.div
              animate={{ rotate: [0, 12, -8, 0], y: [0, -7, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="text-4xl"
            >
              ✳
            </motion.div>

          <div className="hero-card">
            {/* Replace this visual with your photograph later */}
            <div className="portrait-art">
              <div className="art-circle art-circle-yellow" />
              <div className="art-circle art-circle-pink" />
              <div className="art-circle art-circle-teal" />

              <div className="art-grid" />

              <div className="art-top-label">
                <Sparkles size={20} />
                <span>ARTIFICIAL INTELLIGENCE</span>
              </div>

              <div className="art-center">
                <span className="art-symbol">AI</span>
                <span className="art-plus">+</span>
                <span className="art-symbol">ML</span>
              </div>

              <div className="art-caption">
                <span>Ideas into</span>
                <strong>Intelligent systems.</strong>
              </div>

              <span className="floating-tag floating-tag-one">LLMs</span>
              <span className="floating-tag floating-tag-two">NLP</span>
              <span className="floating-tag floating-tag-three">RESEARCH</span>

              <div className="art-star">✳</div>
            </div>

            <div className="hero-card-footer">
              <strong>Vimaleswar A.</strong>
              <span>AI/ML · LLMs · Research</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="feature-chip chip-pink">GENERATIVE AI</div>
            <div className="feature-chip chip-teal">NLP & LLMs</div>
            <div className="feature-chip chip-yellow">RESEARCH</div>
          </div>
        </motion.div>
      </section>

      {/* BOTTOM STRIP */}
      <section className="border-y-2 border-black bg-[#171717] px-6 py-5 text-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center text-sm font-bold tracking-wide sm:justify-between lg:px-6">
          <span>✳ Generative AI</span>
          <span>✳ Machine Learning</span>
          <span>✳ NLP & LLMs</span>
          <span>✳ Research & Development</span>
          <span>✳ Full Stack Engineering</span>
        </div>
      </section>

    </main>
  );
}
