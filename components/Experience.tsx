
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  GraduationCap,
  BriefcaseBusiness,
  FlaskConical,
  BookOpen,
  Sparkles,
} from "lucide-react";

const highlights = [
  "Conducted the first systematic empirical study of open-source LLMs for LTL-to-NL translation, screening 40 models and evaluating 16 selected models across 7 prompting strategies, 80 LTL formulas, and 4 datasets.",

  "Developed a multi-metric evaluation framework using BLEU, ROUGE-L, METEOR, TSED, and SBERT. Expert evaluation of 400 translations achieved 88.5% majority-vote correctness and identified 4 major semantic error categories.",

  "Demonstrated that small and medium-sized LLMs can achieve competitive LTL-to-NL translation performance through effective few-shot prompting without fine-tuning.",

  "Investigated batch prompting across 10 LLMs, 7 prompting strategies, and 5 batch sizes, reducing inference requests by up to 93.75% and token consumption by up to 83.11%. Evaluated 2,000 batch-generated translations, achieving 83.95% overall correctness, with batch size 4 reaching 91.75%.",
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#F8F0D5] px-6 pt-12 pb-16 lg:px-12 lg:pt-16 lg:pb-20"
    >
      {/* BACKGROUND GRID */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(rgba(23,23,23,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(23,23,23,0.055) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1300px]">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="mb-4 text-xs font-black tracking-[0.22em] text-[#655F55]">
            EDUCATION & EXPERIENCE
          </p>

          <h2 className="inline-block border-b-[6px] border-[#F5D34F] pb-1 text-5xl font-black tracking-[-0.06em] sm:text-6xl">
            My Journey
          </h2>

          <p className="mt-5 max-w-[650px] text-lg leading-8 text-[#514D46]">
            From academic foundations to building intelligent systems
            through research and engineering.
          </p>
        </motion.div>

        {/* MAIN TWO-COLUMN LAYOUT */}
        <div className="grid items-stretch gap-8 lg:grid-cols-[1.15fr_0.85fr]">

          {/* LEFT — EDUCATION AND EXPERIENCE */}
          <div className="space-y-7">

            {/* EDUCATION */}
            <motion.article
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border-2 border-black bg-[#FFFDF5] p-6 shadow-[6px_6px_0_#171717] sm:p-8"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center border-2 border-black bg-[#F5D34F] shadow-[3px_3px_0_#171717]">
                    <GraduationCap size={22} />
                  </span>
                  <div>
                    <p className="text-xs font-black tracking-[0.18em]">
                      EDUCATION
                    </p>
                    <p className="text-xs text-[#756E62]">
                      College
                    </p>
                  </div>
                </div>

                <span className="bg-[#91DED0] px-3 py-1.5 text-[10px] font-black">
                  Dec 2020 - Jun 2025
                </span>
              </div>

              <h3 className="text-2xl font-black tracking-tight sm:text-3xl">
                BS-MS
              </h3>

              <p className="mt-1 text-base font-bold text-[#665F55]">
                Electrical Engineering and Computer Science (Major)
              </p>

              <p className="mt-1 text-sm font-medium text-[#665F55]">
                Data Science and Engineering (Minor)
              </p>

              <p className="mt-4 text-sm font-semibold text-[#514D46]">
                Indian Institute of Science Education and Research (IISER) Bhopal
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <span className="border border-black/50 bg-[#F8F0D5] px-3 py-2 text-xs font-bold">
                  CGPA: 7.95 / 10
                </span>
                <span className="border border-black/50 bg-[#F8F0D5] px-3 py-2 text-xs font-bold">
                  Bhopal, India
                </span>
              </div>
            </motion.article>

            {/* EXPERIENCE */}
            <motion.article
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="border-2 border-black bg-[#FFFDF5] shadow-[6px_6px_0_#171717]"
            >
              <div className="p-6 sm:p-8">

                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center border-2 border-black bg-[#F28C65] shadow-[3px_3px_0_#171717]">
                      <BriefcaseBusiness size={21} />
                    </span>
                    <div>
                      <p className="text-xs font-black tracking-[0.18em]">
                        PROFESSIONAL EXPERIENCE
                      </p>
                      <p className="text-xs text-[#756E62]">
                        Research & development
                      </p>
                    </div>
                  </div>

                  <span className="bg-[#91DED0] px-3 py-1.5 text-[10px] font-black">
                    JUL 2025 - PRESENT
                  </span>
                </div>

                <h3 className="text-2xl font-black tracking-tight">
                  Project Associate - I
                </h3>

                <p className="mt-1 text-sm font-bold text-[#665F55]">
                  Department of EECS · IISER Bhopal
                </p>

                <div className="mt-5 flex items-center gap-2">
                  <FlaskConical size={17} className="text-[#F28C65]" />
                  <p className="text-xs font-black tracking-wider">
                    RESEARCH FOCUS: LTL-TO-NL TRANSLATION
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  {highlights.map((item, index) => (
                    <div
                      key={index}
                      className="flex gap-3 text-sm leading-7 text-[#514D46]"
                    >
                      <span className="mt-1 font-black text-[#F28C65]">
                        ✳
                      </span>
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* RESEARCH OUTPUT */}
              <div className="border-t-2 border-black bg-[#FFF9E9] px-6 py-5 sm:px-8">
                <div className="mb-3 flex items-center gap-2">
                  <BookOpen size={17} />
                  <p className="text-[10px] font-black tracking-[0.18em]">
                    RESEARCH OUTPUT
                  </p>
                </div>

                <p className="text-sm font-bold leading-6">
                  3 Conference Publications
                  <span className="mx-2 text-[#F28C65]">·</span>
                  1 Accepted Journal Paper
                </p>
              </div>
            </motion.article>
          </div>

          {/* RIGHT — ANIMATED RESEARCHER ILLUSTRATION */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex h-full min-h-[760px] flex-col items-center justify-between overflow-hidden border-2 border-black bg-[#F5EBCB] p-6 shadow-[6px_6px_0_#171717]"
          >
            {/* DECORATIVE CIRCLES */}
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5D34F] sm:h-96 sm:w-96" />

            <div className="absolute left-8 top-10 h-4 w-4 rounded-full bg-[#F28C65]" />
            <div className="absolute right-10 top-28 h-5 w-5 rounded-full bg-[#91DED0]" />
            <div className="absolute bottom-24 left-10 h-3 w-3 rounded-full bg-[#C7B4E8]" />
            <div className="absolute bottom-36 right-12 h-4 w-4 rounded-full bg-[#F28C65]" />

            {/* FLOATING RESEARCH LABELS */}
            <motion.div
              animate={{ y: [0, -9, 0], rotate: [-3, 0, -3] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-5 top-16 z-20 border-2 border-black bg-[#FFFDF5] px-4 py-3 shadow-[3px_3px_0_#171717]"
            >
              <p className="text-[10px] font-black tracking-wider">
                RESEARCH
              </p>
              <p className="text-xs text-[#756E62]">
                Explore ideas
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 9, 0], rotate: [2, -2, 2] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-4 top-16 z-20 border-2 border-black bg-[#91DED0] px-4 py-3 shadow-[3px_3px_0_#171717]"
            >
              <p className="text-[10px] font-black tracking-wider">
                Build & evaluate
              </p>
              <p className="text-xs">
                LLMs
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-25 left-5 z-20 border-2 border-black bg-[#C7B4E8] px-4 py-3 shadow-[3px_3px_0_#171717]"
            >
              <p className="text-[10px] font-black tracking-wider">
                EXPERIMENT
              </p>
              <p className="text-xs">
                Learn by doing
              </p>
            </motion.div>

            {/* YOUR ILLUSTRATED PORTRAIT */}
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, 0.6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 -my-10 mt-4 flex w-full flex-1 items-center justify-center"
            >
              <Image
                src="/AI_research.png"
                alt="Illustrated portrait of Vimaleswar"
                width={1199}
                height={1312}
                priority
                className="mx-auto h-auto w-full max-w-[600px] scale-125 object-contain"
              />
            </motion.div>

            {/* BOTTOM CAPTION */}
            <div className="relative z-20 mt-8 text-center">
              <div className="mb-3 flex items-center justify-center gap-2">
              </div>

              <p className="text-xl font-black italic sm:text-2xl">
                Turning experiments into useful systems.
              </p>
            </div>

            {/* ANIMATION STYLES */}
            <style jsx>{`
                            .researcher-head {
                                animation: headMove 4s ease-in-out infinite;
                                transform-origin: center bottom;
                            }

                            .researcher-arm-left {
                                animation: leftWave 3s ease-in-out infinite;
                            }

                            .researcher-arm-right {
                                animation: rightWave 3s ease-in-out infinite;
                            }

                            @keyframes headMove {
                                0%, 100% {
                                    rotate: 0deg;
                                }
                                45% {
                                    rotate: 4deg;
                                }
                                70% {
                                    rotate: -3deg;
                                }
                            }

                            @keyframes leftWave {
                                0%, 100% {
                                    rotate: 25deg;
                                }
                                50% {
                                    rotate: 12deg;
                                }
                            }

                            @keyframes rightWave {
                                0%, 100% {
                                    rotate: -25deg;
                                }
                                50% {
                                    rotate: -12deg;
                                }
                            }

                            @media (prefers-reduced-motion: reduce) {
                                .researcher-head,
                                .researcher-arm-left,
                                .researcher-arm-right {
                                    animation: none;
                                }
                            }
                        `}</style>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
