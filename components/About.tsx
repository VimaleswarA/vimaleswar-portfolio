"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <>
      {/* ABOUT SECTION */}
      <section
        id="about"
        className="hero-section relative border-b-2 border-black px-6 py-16 lg:px-12 lg:py-16"
      >
        {/* DECORATIVE SHAPES */}
        <div className="hero-decoration decoration-one" />
        <div className="hero-decoration decoration-two" />

        {/* SAME WIDTH AS EXPERIENCE SECTION */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1300px] items-center gap-12 lg:min-h-[820px] lg:grid-cols-[1.05fr_0.95fr]">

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
              I work across Generative AI, NLP, Large Language Models and
              Machine Learning - turning research ideas into useful,
              real-world applications.
            </p>
          </motion.div>

          {/* RIGHT VISUAL — 3D NEURAL CORE */}
          <div className="neural-scene neural-scene-v2">
            <div className="neural-grid" />
            <div className="neural-glow neural-glow-one" />
            <div className="neural-glow neural-glow-two" />

            <div className="neural-label">
              <span className="status-dot" />
              INTELLIGENCE IN MOTION
            </div>

            <div className="neural-stage">
              {/* ATMOSPHERIC RINGS */}
              <div className="energy-halo halo-one" />
              <div className="energy-halo halo-two" />

              {/* 3D ORBITAL SYSTEM */}
              <div className="orbit-system">
                <div className="orbit-v2 orbit-v2-one">
                  <span className="orbit-particle particle-one" />
                </div>

                <div className="orbit-v2 orbit-v2-two">
                  <span className="orbit-particle particle-two" />
                </div>

                <div className="orbit-v2 orbit-v2-three">
                  <span className="orbit-particle particle-three" />
                </div>

                <div className="orbit-v2 orbit-v2-four">
                  <span className="orbit-particle particle-four" />
                </div>
              </div>

              {/* CENTRAL 3D SPHERE */}
              <div className="core-shadow" />

              <div className="core-v2">
                <div className="core-v2-backlight" />

                <div className="core-v2-surface">
                  <div className="core-v2-reflection" />
                  <div className="core-v2-shine" />

                  <div className="core-v2-content">
                    <strong>AI</strong>
                    <span className="core-v2-plus">+</span>
                    <strong>ML</strong>
                  </div>
                </div>
              </div>

              {/* FLOATING TECHNOLOGY LABELS */}
              <div className="floating-chip chip-ai">
                <span>✦</span> GENERATIVE AI
              </div>

              <div className="floating-chip chip-nlp">
                <span>◈</span> NLP &amp; LLMs
              </div>

              <div className="floating-chip chip-research">
                <span>⌘</span> RESEARCH
              </div>

              <div className="floating-chip chip-device">
                <span>◎</span> ON-DEVICE AI
              </div>

              {/* FLOATING DETAILS */}
              <span className="core-spark spark-one">✳</span>
              <span className="core-spark spark-two">✦</span>
              <span className="core-spark spark-three">✧</span>
              <span className="core-spark spark-four">✳</span>
            </div>

            <div className="neural-caption">
              <div>
                <span>BEYOND THE ALGORITHM</span>
                <h3>Building intelligent experiences</h3>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}