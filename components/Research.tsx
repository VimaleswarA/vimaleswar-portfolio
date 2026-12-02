
"use client";

import { motion } from "framer-motion";

import Image from "next/image";

import {
    ArrowUpRight,
    ArrowRight,
    FileText,
    Play,
    Image as ImageIcon,
    Bot,
    BrainCircuit,
    Workflow,
    ShieldCheck,
    Sparkles,
    BookOpen,
    Layers,
    Microscope,
} from "lucide-react";

const publications = [
    {
        number: "02",
        category: "LLMs · FORMAL METHODS",
        color: "#9c75dfd8",
        venue: "ENASE 2026",
        status: "Published",
        title:
            "Towards Interpretable Formal Software Requirements: Empirical Assessment of Open-Source LLMs for LTL to NL Translation",
        authors: "Vimaleswar A and Arpit Sharma",
        description:
            "An empirical assessment of open-source large language models for translating Linear Temporal Logic (LTL) specifications into Natural Language (NL).",
        link: "https://www.scitepress.org/Papers/2026/148146/148146.pdf",
        presentationLink: "/presentations/ENASE_Presentation.pdf",
        highlights: [
            "Evaluated 40 open-source LLMs and selected 16 models across five size categories for detailed analysis.",
            "Generated 8,960 LTL-to-NL translations using 7 prompting strategies across 4 datasets.",
            "Demonstrated that few-shot prompting and smaller models can achieve competitive translation performance without fine-tuning.",
        ],
        icon: Workflow,
    },
    {
        number: "03",
        category: "LLMs · FORMAL METHODS · Human Evaluation",
        color: "#c49d93",
        venue: "Springer CCIS 2027",
        status: "Accepted",
        title:
            "A Systematic Empirical Study of Open-Source Large Language Models for Linear Temporal Logic to Natural Language Translation",
        authors: "Vimaleswar A and Arpit Sharma",
        description:
            "A systematic empirical investigation of open-source large language models and their capabilities in translating formal temporal specifications into natural language.",
        link: null,
        highlights: [
            "Conducted human evaluation of 400 LTL-to-NL translations by three domain experts, with 88.5% classified as semantically correct.",
            "Assessed inter-annotator agreement using Cohen's Kappa and Fleiss' Kappa, demonstrating mostly substantial agreement among experts.",
            "Identified four major translation error categories.",
        ],
        icon: BrainCircuit,
    },
    {
        number: "04",
        category: "PROMPT ENGINEERING · LLMs · BATCH PROMPTING",
        color: "#7DA8F7",
        venue: "FormaliSE 2027",
        status: "Accepted",
        title:
            "Does Batch Size Matter? Investigating the Impact of Batch Prompting on LTL-to-NL Translation Using Open-Source LLMs",
        authors: "Vimaleswar A and Arpit Sharma",
        description:
            "Investigating how batch prompting influences the quality and efficiency of LTL-to-NL translation using open-source large language models.",
        link: null,
        highlights: [
            "Evaluated 10 open-source LLMs, 7 prompting strategies, 80 LTL formulas across 4 datasets, and 5 batch sizes.",
            "Achieved up to 30.79% improvement in translation score using batch prompting.",
            "Reduced inference requests by 93.75% and input token consumption by up to 83.11%.",
            "Achieved the highest human-evaluated correctness of 91.75% at batch size 4.",
        ],
        icon: Layers,
    },
    {
        number: "05",
        category: "REQUIREMENTS ENGINEERING · NLP · CrowdRE",
        color: "#F17C80",
        venue: "ISEC 2027",
        status: "Accepted",
        title:
            "Beyond Performance: Evaluating LLM Explanations and Errors in CrowdRE Requirement Classification",
        authors: "Uttam Kumar, Vimaleswar A and Arpit Sharma",
        description:
            "Evaluates LLM-based CrowdRE requirement classification, examining classification performance, generated explanations, and the reasoning errors behind misclassifications.",
        link: null,
        highlights: [
            "Evaluated 4 open-source LLMs across 7 CrowdRE requirement-classification tasks using 3 prompting strategies.",
            "Achieved a maximum Macro-F1 score of 92.64% using Llama-3.3-70B with Few-Shot Reasoning.",
            "Analyzed 879 misclassifications, identifying four reasoning-error types, with Incorrect Logical Rule accounting for 68.37% of errors.",
        ],
        icon: Sparkles,
    },
];

export default function Research() {
    return (
        <section
            id="research"
            className="relative overflow-hidden border-t-2 border-black bg-[#F8F0D5] px-6 py-16 lg:px-12 lg:py-20"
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

            {/* DECORATIVE BACKGROUND */}

            <div className="relative z-10 mx-auto max-w-[1300px]">

                {/* SECTION HEADER */}



                {/* SECTION HEADER */}

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <p className="mb-5 text-xs font-black tracking-[0.22em] text-[#655F55]">
                        RESEARCH · INNOVATION · PUBLICATIONS
                    </p>

                    <h2 className="block w-fit border-b-[6px] border-[#F5D34F] pb-1 text-5xl font-black tracking-[-0.06em] sm:text-6xl">
                        Research & Publications
                    </h2>

                    <div className="mt-0 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <p className="max-w-[590px] text-lg leading-8 text-[#514D46]">
                            Where research meets real-world impact.
                        </p>

                        <div className="flex gap-3">
                            <div className="border-2 border-black bg-[#FFFDF5] px-4 py-3 shadow-[3px_3px_0_#171717]">
                                <p className="text-2xl font-black">05</p>
                                <p className="text-[9px] font-black tracking-widest text-[#756E62]">
                                    PUBLICATIONS
                                </p>
                            </div>

                            <div className="border-2 border-black bg-[#91DED0] px-4 py-3 shadow-[3px_3px_0_#171717]">
                                <p className="text-2xl font-black">04</p>
                                <p className="text-[9px] font-black tracking-widest">
                                    ACCEPTED
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* FEATURED PUBLICATION — EMOSAPP */}

                <motion.article
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.65 }}
                    className="group relative mb-10 overflow-hidden border-2 border-black bg-[#FFFDF5] shadow-[7px_7px_0_#171717] transition-all duration-300 hover:-translate-y-1 hover:shadow-[10px_10px_0_#171717]"
                >
                    <div className="grid lg:grid-cols-[1.3fr_0.7fr]">

                        {/* LEFT — PAPER INFORMATION */}

                        <div className="p-6 sm:p-9 lg:p-10">

                            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-black text-[#8A8172]">
                                        01
                                    </span>

                                    <span className="flex h-10 w-10 items-center justify-center border-2 border-black bg-[#F5D34F] shadow-[3px_3px_0_#171717]">
                                        <Bot size={22} strokeWidth={2.2} />
                                    </span>

                                    <span className="text-[10px] font-black tracking-[0.14em] sm:text-xs">
                                        GENERATIVE AI · NLP · MENTAL HEALTH
                                    </span>
                                </div>

                                <span className="border-2 border-black bg-[#91DED0] px-3 py-1 text-[10px] font-black tracking-wider">
                                    PUBLISHED
                                </span>
                            </div>

                            {/* VENUE BADGE */}

                            <div className="mb-5">
                                <span className="inline-flex border-2 border-black bg-[#F5D34F] px-3 py-1.5 text-[11px] font-black shadow-[2px_2px_0_#171717]">
                                    IJCNLP-AACL 2025
                                </span>
                            </div>

                            <h3 className="max-w-[750px] text-3xl font-black leading-tight tracking-[-0.045em] sm:text-4xl">
                                An Offline Mobile Conversational Agent for Mental Health
                                Support: Learning from Emotional Dialogues and
                                Psychological Texts with Student-Centered Evaluation
                            </h3>

                            <p className="mt-5 text-sm font-bold leading-6 text-[#665F55]">
                                Vimaleswar A, Prabhu Nandan Sahu, Nilesh Kumar Sahu and Haroon R Lone
                            </p>

                            <div className="my-6 h-[2px] w-full bg-black/15" />

                            <p className="max-w-[650px] text-base leading-7 text-[#514D46]">
                                An offline, privacy-preserving conversational AI
                                application for mental health support, designed to
                                bring emotional support directly to smartphones using
                                fine-tuned and quantized language models.
                            </p>

                            {/* RESEARCH TAGS */}

                            <div className="mt-6 flex flex-wrap gap-2">
                                {[
                                    "Fine-tune",
                                    "QAT-LoRA",
                                    "On-Device AI",
                                    "Chatbot",
                                    "Mental Health",
                                    "ExecuTorch",
                                    "Torchtune",
                                ].map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full border border-black/70 bg-[#FFFDF5] px-3 py-1.5 text-xs font-bold transition-colors hover:bg-[#F5D34F]"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* PAPER, POSTER AND VIDEO LINKS */}

                            <div className="mt-8 flex flex-wrap gap-3">

                                <a
                                    href="https://aclanthology.org/2025.ijcnlp-long.191/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 border-2 border-black bg-[#F5D34F] px-4 py-3 text-sm font-black shadow-[4px_4px_0_#171717] transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_#171717]"
                                >
                                    <FileText size={17} />
                                    Read Paper
                                    <ArrowUpRight size={17} />
                                </a>

                                <a
                                    href="/Poster_IJCNLP_AACL.pdf"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 border-2 border-black bg-[#91DED0] px-4 py-3 text-sm font-black shadow-[4px_4px_0_#171717] transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_#171717]"
                                >
                                    <ImageIcon size={17} />
                                    View Poster
                                    <ArrowUpRight size={17} />
                                </a>

                                <a
                                    href="https://underline.io/lecture/138119-an-offline-mobile-conversational-agent-for-mental-health-support-learning-from-emotional-dialogues-and-psychological-texts-with-student-centered-evaluation"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 border-2 border-black bg-[#F17C80] px-4 py-3 text-sm font-black shadow-[4px_4px_0_#171717] transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_#171717]"
                                >
                                    <Play size={17} />
                                    Watch Presentation
                                    <ArrowUpRight size={17} />
                                </a>

                            </div>
                        </div>

                        {/* RIGHT — FEATURED RESEARCH VISUAL */}

                        <div className="relative flex min-h-[350px] flex-col items-center justify-center overflow-hidden border-t-2 border-black bg-[#F9F2DE] p-7 lg:border-l-2 lg:border-t-0">

                            <div
                                className="pointer-events-none absolute inset-0 opacity-40"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(rgba(23,23,23,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(23,23,23,0.07) 1px, transparent 1px)",
                                    backgroundSize: "25px 25px",
                                }}
                            />

                            <div className="absolute left-8 top-8 border-2 border-black bg-white px-3 py-2 text-[9px] font-black tracking-widest shadow-[3px_3px_0_#171717]">
                                FEATURED RESEARCH
                            </div>

                            <div className="absolute h-64 w-64 rounded-full border-2 border-dashed border-[#D94368]/60" />

                            <div className="absolute h-48 w-48 rotate-45 rounded-[35%] border-2 border-[#91BFB4]" />

                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                    duration: 30,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                                className="absolute h-56 w-56 rounded-full border border-[#D9A83F]/70"
                            />

                            {/* OFFICIAL EMOSAPP LOGO */}

                            <motion.div
                                animate={{ y: [0, -9, 0], rotate: [-2, 1, -2] }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="relative z-10 flex h-48 w-48 items-center justify-center overflow-hidden border-[3px] border-black bg-white shadow-[7px_7px_0_#171717] sm:h-56 sm:w-56"
                            >
                                <Image
                                    src="/EmoSApp_logo.png"
                                    alt="EmoSApp official application logo"
                                    width={250}
                                    height={260}
                                    priority
                                    className="h-full w-full object-contain"
                                />
                            </motion.div>

                            <div className="absolute left-[5%] top-[28%] rotate-[-6deg] border-2 border-black bg-[#91DED0] px-3 py-2 text-[10px] font-black shadow-[3px_3px_0_#171717]">
                                ON-DEVICE AI
                            </div>

                            <div className="absolute right-[5%] top-[25%] rotate-6 border-2 border-black bg-[#F17C80] px-3 py-2 text-[10px] font-black shadow-[3px_3px_0_#171717]">
                                NLP & LLMs
                            </div>

                            <div className="absolute bottom-[19%] left-[8%] rotate-3 border-2 border-black bg-[#C9B8E8] px-3 py-2 text-[10px] font-black shadow-[3px_3px_0_#171717]">
                                PRIVACY FIRST
                            </div>

                            <div className="absolute bottom-[16%] right-[5%] rotate-[-5deg] border-2 border-black bg-[#A8B8E8] px-3 py-2 text-[10px] font-black shadow-[3px_3px_0_#171717]">
                                OFFLINE READY
                            </div>

                            <span className="absolute right-[22%] top-[12%] text-3xl font-black text-[#D94368]">
                                ✳
                            </span>

                            <span className="absolute bottom-[12%] left-[25%] text-2xl font-black">
                                ✦
                            </span>

                        </div>
                    </div>

                    {/* FEATURED FOOTER */}

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-black bg-[#FFF9E9] px-6 py-4 sm:px-9">
                        <div className="flex items-center gap-2">
                            <ShieldCheck size={17} className="text-[#239B68]" />

                            <span className="text-[10px] font-black tracking-[0.15em]">
                                OFFLINE · PRIVACY-PRESERVING · SMARTPHONE-READY
                            </span>
                        </div>
                    </div>

                </motion.article>

                {/* REMAINING FOUR PUBLICATIONS */}

                <div className="grid gap-6 lg:grid-cols-2">

                    {publications.map((paper, index) => {
                        const Icon = paper.icon;

                        return (
                            <motion.article
                                key={paper.number}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{
                                    duration: 0.55,
                                    delay: (index % 2) * 0.12,
                                }}
                                className="group flex flex-col border-2 border-black bg-[#FFFDF5] shadow-[5px_6px_0_#171717] transition-all duration-300 hover:-translate-y-1 hover:shadow-[8px_9px_0_#171717]"
                            >
                                <div className="flex flex-1 flex-col p-6 sm:p-8">

                                    {/* CARD TOP */}

                                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                                        <div className="flex items-center gap-3">
                                            <span className="text-sm font-black text-[#8A8172]">
                                                {paper.number}
                                            </span>

                                            <span
                                                className="flex h-10 w-10 items-center justify-center border-2 border-black shadow-[3px_3px_0_#171717]"
                                                style={{ backgroundColor: paper.color }}
                                            >
                                                <Icon size={21} strokeWidth={2.2} />
                                            </span>
                                        </div>

                                        <span
                                            className={`border-2 border-black px-3 py-1 text-[9px] font-black tracking-wider ${paper.status === "Published"
                                                ? "bg-[#91DED0]"
                                                : "bg-[#F5D34F]"
                                                }`}
                                        >
                                            {paper.status === "Accepted"
                                                ? "ACCEPTED · FORTHCOMING"
                                                : "PUBLISHED"}
                                        </span>

                                    </div>

                                    {/* CATEGORY */}

                                    <p className="mb-3 text-[9px] font-black tracking-[0.15em] text-[#756E62]">
                                        {paper.category}
                                    </p>

                                    {/* TITLE */}

                                    <h4 className="text-xl font-black leading-snug tracking-[-0.035em] sm:text-2xl">
                                        {paper.title}
                                    </h4>

                                    {/* UNIFORM VENUE + YEAR BADGE */}

                                    <div className="mt-5">
                                        <span
                                            className="inline-flex border-2 border-black px-3 py-1.5 text-[11px] font-black shadow-[2px_2px_0_#171717]"
                                            style={{ backgroundColor: paper.color }}
                                        >
                                            {paper.venue}
                                        </span>
                                    </div>

                                    {/* AUTHORS */}

                                    <p className="mt-4 text-xs font-bold leading-6 text-[#665F55]">
                                        {paper.authors}
                                    </p>

                                    {/* DESCRIPTION */}

                                    <p className="mt-4 text-sm leading-7 text-[#514D46]">
                                        {paper.description}
                                    </p>

                                    {/* HIGHLIGHTS */}

                                    <div className="mt-5 space-y-3 border-t-2 border-black/15 pt-5">
                                        {paper.highlights.map((highlight, i) => (
                                            <div
                                                key={i}
                                                className="flex gap-3 text-sm leading-6 text-[#514D46]"
                                            >
                                                <span
                                                    className="font-black"
                                                    style={{ color: paper.color }}
                                                >
                                                    ✳
                                                </span>

                                                {highlight}
                                            </div>
                                        ))}
                                    </div>


                                    {/* PAPER AND PRESENTATION LINKS */}

                                    <div className="mt-6 flex flex-wrap gap-3">

                                        {paper.link ? (

                                            <a
                                                href={paper.link}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-2 border-2 border-black px-4 py-3 text-sm font-black shadow-[4px_4px_0_#171717] transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_#171717]"
                                                style={{ backgroundColor: paper.color }}
                                            >
                                                <FileText size={17} />
                                                Read Paper
                                                <ArrowUpRight size={17} />
                                            </a>


                                        ) : (
                                            <div className="inline-flex items-center gap-2 border-2 border-dashed border-black/30 bg-[#F8F0D5] px-4 py-3 text-xs font-bold text-[#756E62]">
                                                <Microscope size={16} />
                                                Publication forthcoming
                                            </div>
                                        )}

                                        {paper.presentationLink && (
                                            <a
                                                href={paper.presentationLink}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-2 border-2 border-black bg-[#91DED0] px-4 py-3 text-sm font-black shadow-[4px_4px_0_#171717] transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_#171717]"
                                            >
                                                <Play size={17} />
                                                View Presentation
                                                <ArrowUpRight size={17} />
                                            </a>
                                        )}

                                    </div>

                                </div>
                            </motion.article>
                        );
                    })}

                </div>

                {/* BOTTOM RESEARCH STRIP */}

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 pt-7 text-center"
                >
                    <span className="text-[10px] font-black tracking-[0.16em]">
                        RESEARCH
                    </span>

                    <ArrowRight size={17} className="text-[#D94368]" />

                    <span className="text-[10px] font-black tracking-[0.16em]">
                        INNOVATE
                    </span>

                    <ArrowRight size={17} className="text-[#D94368]" />

                    <span className="text-[10px] font-black tracking-[0.16em]">
                        EVALUATE
                    </span>

                    <ArrowRight size={17} className="text-[#D94368]" />

                    <span className="text-[10px] font-black tracking-[0.16em]">
                        PUBLISH
                    </span>
                </motion.div>


            </div>
        </section>
    );
}
