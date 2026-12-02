
"use client";

import { motion } from "framer-motion";
import {
    ArrowUpRight,
    Mail,
    FileText,
    Send,
    Sparkles,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
    return (
        <section
            id="contact"
            className="relative min-h-[calc(100vh-90px)] overflow-hidden border-t-2 border-black bg-[#F8F0D5] px-6 py-8 lg:px-12 lg:py-9"
        >
            {/* BACKGROUND GRID */}
            <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(23,23,23,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(23,23,23,0.07) 1px, transparent 1px)",
                    backgroundSize: "34px 34px",
                }}
            />

            {/* DECORATIVE BACKGROUND BLOBS */}

            <div className="relative mx-auto max-w-[1440px]">

                {/* SECTION HEADER */}
                <div className="mb-9 flex items-center gap-5">
                    <div className="border-2 border-black bg-[#D94368] px-5 py-2 shadow-[4px_4px_0_#171717]">
                        <span className="text-sm font-black tracking-wide">
                            CONTACT
                        </span>
                    </div>

                    <div className="h-[2px] flex-1 bg-black/25" />

                    <span className="hidden text-xs font-black tracking-[0.2em] text-[#766D60] sm:block">
                        OPEN TO NEW CONNECTIONS
                    </span>
                </div>

                <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">

                    {/* LEFT CONTENT */}
                    <motion.div
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative z-10"
                    >
                        <div className="mb-6 inline-flex items-center gap-2 text-sm font-black tracking-widest text-[#655F55]">
                            <span className="h-3 w-3 rounded-full bg-[#91DED0] ring-4 ring-[#91DED0]/30" />
                            HAVE AN IDEA?
                        </div>

                        <h2 className="max-w-[650px] text-6xl font-black leading-[0.98] tracking-[-0.065em] sm:text-7xl xl:text-[88px]">
                            Let's turn
                            <br />
                            ideas into
                            <br />
                            <span className="relative inline-block">
                                <span className="relative z-10">impact.</span>
                                <span className="absolute bottom-1 left-0 z-0 h-[42%] w-full -rotate-2 bg-[#F7D04B]" />
                            </span>
                            <span className="text-[#D94368]"> ✳</span>
                        </h2>

                        <p className="mt-8 max-w-[510px] text-lg leading-8 text-[#514D46] sm:text-xl">
                            Whether it's an exciting AI project, a research
                            collaboration, an engineering opportunity, or simply
                            an interesting conversation, I'm always happy to connect.
                        </p>

                        {/* CONTACT LINKS */}
                        <div className="mt-10 grid max-w-[500px] grid-cols-2 gap-4">

                            <a
                                href="mailto:vimaleee2002@gmail.com"
                                className="group flex min-h-[68px] items-center justify-between border-2 border-black bg-[#F7D04B] px-4 font-black shadow-[5px_5px_0_#171717] transition-all duration-200 hover:-translate-y-1 hover:shadow-[7px_7px_0_#171717]"
                            >
                                <span className="flex items-center gap-3">
                                    <Mail size={21} />
                                    Email
                                </span>
                                <ArrowUpRight size={19} />
                            </a>

                            <a
                                href="/resume.pdf"
                                target="_blank"
                                rel="noreferrer"
                                className="group flex min-h-[68px] items-center justify-between border-2 border-black bg-[#F17C80] px-4 font-black shadow-[5px_5px_0_#171717] transition-all duration-200 hover:-translate-y-1 hover:shadow-[7px_7px_0_#171717]"
                            >
                                <span className="flex items-center gap-3">
                                    <FileText size={21} />
                                    Resume
                                </span>
                                <ArrowUpRight size={19} />
                            </a>

                            <a
                                href="https://linkedin.com/in/vimaleswar24"
                                target="_blank"
                                rel="noreferrer"
                                className="group flex min-h-[68px] items-center justify-between border-2 border-black bg-[#0A66C2] text-white px-4 font-black shadow-[5px_5px_0_#171717] transition-all duration-200 hover:-translate-y-1 hover:shadow-[7px_7px_0_#171717]"
                            >
                                <span className="flex items-center gap-3">
                                    <FaLinkedin size={21} />
                                    LinkedIn
                                </span>
                                <ArrowUpRight size={19} />
                            </a>

                            <a
                                href="https://github.com/VimaleswarA"
                                target="_blank"
                                rel="noreferrer"
                                className="group flex min-h-[68px] items-center justify-between border-2 border-black bg-[#C9B8E8] text-[#171717] px-4 font-black shadow-[5px_5px_0_#171717] transition-all duration-200 hover:-translate-y-1 hover:shadow-[7px_7px_0_#171717]"
                            >
                                <span className="flex items-center gap-3">
                                    <FaGithub size={21} />
                                    GitHub
                                </span>
                                <ArrowUpRight size={19} />
                            </a>

                        </div>

                        {/* SECONDARY EMAIL */}
                        <div className="mt-9 flex items-center gap-3">
                            <span className="text-sm font-bold text-[#655F55]">
                                Also reach me at
                            </span>

                            <a
                                href="mailto:vimaleswar24@gmail.com"
                                className="border-b-2 border-black pb-1 text-sm font-black hover:text-[#D94368]"
                            >
                                vimaleswar24@gmail.com
                                <ArrowUpRight className="ml-1 inline" size={14} />
                            </a>
                        </div>
                    </motion.div>

                    {/* RIGHT — CONNECTION ORBIT */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative mx-auto flex min-h-[440px] w-full max-w-[610px] items-center justify-center"
                    >

                        {/* LARGE ORBIT RINGS */}
                        <div className="absolute h-[390px] w-[390px] rounded-full border-2 border-dashed border-[#8C8577]/60 sm:h-[460px] sm:w-[460px]" />

                        <div className="absolute h-[300px] w-[300px] rotate-[-25deg] rounded-[45%] border-2 border-[#D94368]/50 sm:h-[360px] sm:w-[360px]" />

                        <div className="absolute h-[220px] w-[220px] rotate-45 rounded-[35%] border border-[#287C62]/40" />

                        {/* CENTRAL GLOW */}
                        <div className="absolute h-[330px] w-[330px] rounded-full bg-[#F4A261] /50 blur-3xl" />

                        {/* CENTRAL ENVELOPE CARD */}
                        <motion.div
                            animate={{ y: [0, -12, 0], rotate: [-2, 2, -2] }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="relative z-20 w-[260px] border-[3px] border-black bg-[#FFFDF5] p-5 shadow-[10px_12px_0_#171717] sm:w-[300px]"
                        >
                            {/* CARD TOP */}
                            <div className="mb-8 flex items-center justify-between">
                                <span className="text-[10px] font-black tracking-[0.2em]">
                                    NEW CONNECTION
                                </span>

                                <div className="h-3 w-3 rounded-full bg-[#91DED0] ring-4 ring-[#91DED0]/30" />
                            </div>

                            {/* ENVELOPE */}
                            <div className="relative flex h-[150px] items-center justify-center overflow-hidden border-2 border-black bg-[#F7D04B]">
                                <div className="absolute -left-5 -top-12 h-36 w-36 rotate-45 border-b-2 border-black bg-[#F17C80]" />

                                <div className="absolute -bottom-12 -right-5 h-36 w-36 rotate-45 border-t-2 border-black bg-[#91DED0]" />

                                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-black bg-[#FFFDF5] shadow-[3px_3px_0_#171717]">
                                    <Mail size={32} />
                                </div>
                            </div>

                            {/* CARD BOTTOM */}
                            <div className="mt-6">
                                <p className="text-[10px] font-black tracking-[0.2em] text-[#766D60]">
                                    MESSAGE TRANSMISSION
                                </p>

                                <h3 className="mt-2 text-2xl font-black tracking-tight">
                                    Your ideas.
                                    <br />
                                    My curiosity.
                                </h3>

                                <div className="mt-5 flex items-center justify-between border-t-2 border-black pt-4">
                                    <span className="text-xs font-bold">
                                        Let's talk.
                                    </span>

                                    <Send size={19} />
                                </div>
                            </div>
                        </motion.div>

                        {/* ORBITING IDEA CARD */}
                        <motion.div
                            animate={{ y: [0, 9, 0], rotate: [4, 1, 4] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute right-[0%] top-[13%] z-30 rotate-3 border-2 border-black bg-[#F17C80] px-4 py-3 shadow-[5px_5px_0_#171717]"
                        >
                            <p className="text-[10px] font-black tracking-widest">IDEAS</p>
                            <p className="text-[10px] font-black tracking-widest">RESEARCH</p>
                            <p className="text-[10px] font-black tracking-widest">IMPACT</p>
                        </motion.div>

                        {/* ORBITING COLLABORATION CARD */}
                        <motion.div
                            animate={{ y: [0, -8, 0], rotate: [-4, -1, -4] }}
                            transition={{ duration: 4.5, repeat: Infinity }}
                            className="absolute bottom-[12%] left-[-1%] z-30 -rotate-3 border-2 border-black bg-[#91DED0] px-4 py-3 shadow-[5px_5px_0_#171717]"
                        >
                            <Sparkles size={17} className="mb-2" />
                            <p className="text-xs font-black">GOOD THINGS</p>
                            <p className="text-xs font-black">START WITH</p>
                            <p className="text-xs font-black">A CONVERSATION.</p>
                        </motion.div>

                        {/* ORBITING PAPER PLANE */}
                        <motion.div
                            animate={{
                                x: [0, 9, 0],
                                y: [0, -8, 0],
                                rotate: [-8, 5, -8],
                            }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute left-[9%] top-[9%] z-30 flex h-14 w-14 rotate-[-12deg] items-center justify-center border-2 border-black bg-[#F7D04B] shadow-[4px_4px_0_#171717]"
                        >
                            <Send size={26} />
                        </motion.div>

                        {/* SMALL ORBIT NODES */}
                        <div className="absolute right-[14%] bottom-[14%] h-6 w-6 rounded-full border-2 border-black bg-[#D94368]" />

                        <div className="absolute left-[17%] bottom-[22%] h-4 w-4 rounded-full border-2 border-black bg-[#F7D04B]" />

                        <div className="absolute right-[23%] top-[5%] text-3xl font-black text-[#D94368]">
                            ✳
                        </div>

                        <div className="absolute bottom-[5%] right-[25%] text-2xl font-black">
                            ✦
                        </div>

                        {/* CONNECTING DOT */}
                        <div className="absolute left-[3%] top-[48%] h-3 w-3 rounded-full bg-[#91DED0] ring-4 ring-[#91DED0]/30" />

                    </motion.div>
                </div>

            </div>
        </section>
    );
}
