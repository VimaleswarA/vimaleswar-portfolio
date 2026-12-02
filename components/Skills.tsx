
"use client";

import { motion } from "framer-motion";
import {
    Code2,
    Database,
    Cpu,
    Sparkles,
    Smartphone,
    Cloud,
    ArrowRight,
} from "lucide-react";

const skillGroups = [
    {
        title: "Languages & Programming",
        icon: Code2,
        color: "#F7D04B",
        skills: [
            "Python",
            "C",
            "Kotlin",
            "HTML",
            "CSS",
            "JavaScript",
            "MATLAB",
            "Mathematica",
        ],
    },
    {
        title: "Data & Databases",
        icon: Database,
        color: "#F17C80",
        skills: [
            "Pandas",
            "NumPy",
            "MySQL",
            "FAISS",
            "EDA",
            "Data Cleaning",
            "Matplotlib",
            "Seaborn",
            "Plotly",
        ],
    },
    {
        title: "Machine Learning & Deep Learning",
        icon: Cpu,
        color: "#91DED0",
        skills: [
            "PyTorch",
            "TensorFlow",
            "scikit-learn",
            "Hugging Face",
            "Transformers",
            "NLP Preprocessing",
        ],
    },
    {
        title: "LLM Systems & Generative AI",
        icon: Sparkles,
        color: "#C9B8E8",
        skills: [
            "Prompt Engineering",
            "Fine-Tuning",
            "LoRA / PEFT",
            "Quantization",
            "ExecuTorch",
            "Torchtune",
            "Model Evaluation",
            "RAG",
            "LangChain",
        ],
    },
    {
        title: "Application Development",
        icon: Smartphone,
        color: "#F4A261",
        skills: [
            "React",
            "Next.js",
            "Android Studio",
        ],
    },
    {
        title: "Cloud & Developer Tools",
        icon: Cloud,
        color: "#83B7E8",
        skills: [
            "AWS",
            "GitHub Actions",
            "Git",
        ],
    },
];

export default function Skills() {
    return (
        <section
            id="skills"
            className="relative overflow-hidden border-t-2 border-black bg-[#F8F0D5] px-6 py-10 lg:px-12 lg:py-12"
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

            {/* DECORATIVE BACKGROUND */}
            <div className="relative mx-auto max-w-[1440px]">

                {/* SECTION HEADING */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-7"
                >
                    <p className="mb-4 text-xs font-black tracking-[0.22em] text-[#655F55]">
                        THE TOOLS BEHIND THE WORK
                    </p>

                    <h2 className="inline-block text-5xl font-black leading-none tracking-[-0.065em] sm:text-7xl">
                        My Tech Stack
                    </h2>

                    <div className="mt-2 h-[7px] w-[230px] bg-[#F7D04B]" />

                    <p className="mt-3 max-w-[550px] text-lg leading-8 text-[#514D46]">
                        A collection of tools and technologies powering my research, experiments, and engineering work.
                    </p>
                </motion.div>

                {/* SKILL CATEGORY CARDS */}
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

                    {skillGroups.map((group, index) => {
                        const Icon = group.icon;

                        return (
                            <motion.div
                                key={group.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.55,
                                    delay: (index % 3) * 0.1,
                                }}
                                className="flex min-h-[175px] flex-col border-2 border-black bg-[#FFFDF5] p-4 shadow-[5px_6px_0_#171717] transition-all duration-200 hover:-translate-y-1 hover:shadow-[7px_8px_0_#171717] sm:p-5"
                            >

                                {/* CATEGORY TITLE */}
                                <div className="flex items-center gap-3">

                                    <div
                                        className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-black shadow-[2px_2px_0_#171717]"
                                        style={{ backgroundColor: group.color }}
                                    >
                                        <Icon size={22} strokeWidth={2.3} />
                                    </div>

                                    <h3 className="text-base font-black tracking-tight sm:text-[17px]">
                                        {group.title}
                                    </h3>

                                </div>

                                {/* DIVIDER */}
                                <div className="my-3 h-[2px] w-full bg-black" />

                                {/* INDIVIDUAL SKILL TAGS */}
                                <div className="flex flex-wrap content-start gap-2">

                                    {group.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor = group.color;
                                                e.currentTarget.style.borderColor = "#171717";
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = "#FFFDF5";
                                            }}
                                            className="cursor-default rounded-full border border-black/80 bg-[#FFFDF5] px-3 py-1.5 text-[12px] font-bold tracking-wide text-[#292722] transition-colors duration-200 sm:text-[13px]"
                                        >
                                            {skill}
                                        </span>
                                    ))}

                                </div>

                            </motion.div>
                        );
                    })}

                </div>

                {/* BOTTOM PROCESS STRIP */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 pt-2 text-center"
                >

                </motion.div>

            </div>
        </section>
    );
}
