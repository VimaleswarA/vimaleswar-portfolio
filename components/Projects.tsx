
"use client";

import { motion } from "framer-motion";

import {
    ArrowUpRight,
    ArrowRight,
    Bot,
    MessageSquare,
    TrendingUp,
    ShieldCheck,
    Zap,
} from "lucide-react";

const projects = [
    {
        number: "01",
        category: "GENERATIVE AI · NLP · CONVERSATIONAL AI",
        icon: Bot,
        color: "#ecd061",
        title: "EmoSApp",
        subtitle: "Emotional Support Application",
        description:
            "A fully offline, privacy-preserving mental health chatbot for smartphones, powered by a fine-tuned LLaMA-3.2-1B-Instruct model.",
        technologies: [
            "PyTorch",
            "Fine-tune",
            "QAT-LoRA",
            "Quantization",
            "Torchtune",
            "ExecuTorch",
        ],
        metrics: [
            { value: "14.6K", label: "CUSTOMIZED QA PAIRS" },
            { value: "55%", label: "SMALLER MODEL" },
            { value: "276%", label: "MORE THROUGHPUT" },
            { value: "88%", label: "FIRST-TOKEN LATENCY" },
        ],
        highlights: [
            "Curated 14.6K QA pairs and integrated 5K emotional-support dialogues and improved benchmark accuracy by 6% across nine benchmark tasks.",
            "Achieved an 88% reduction in first-token latency and a 276% increase in throughput.",
            "Evaluated with 50 participants, improving fluency by 8%, empathy by 11%, exploration by 15%, safety by 9% and overall quality by 7%.",
        ],
        link: "https://huggingface.co/SIR-Lab/EmoSApp",
        linkLabel: "Explore Model",
        featured: true,
    },
    {
        number: "02",
        category: "NLP · DEEP LEARNING",
        color: "#a58bd3",
        icon: MessageSquare,
        title: "Sentiment Analysis",
        subtitle: "Amazon Fine-Food Reviews",
        description:
            "An LSTM-based sentiment classification project exploring customer opinions through text preprocessing, exploratory analysis, and model optimization.",
        technologies: [
            "Python",
            "NumPy",
            "Pandas",
            "LSTM",
            "NLP",
            "EDA",
        ],
        highlights: [
            "Performed EDA and NLP preprocessing on a 43K-review subset of the 568K-review dataset.",
            "Optimized dropout, learning rate, and hidden layer size to improve validation performance.",
        ],
        link: "https://github.com/VimaleswarA/Sentiment-Analysis",
        linkLabel: "View on GitHub",
        featured: false,
    },
    {
        number: "03",
        category: "MACHINE LEARNING",
        color: "#F28C65",
        icon: TrendingUp,
        title: "Income Prediction",
        subtitle: "Predicting User Income using ML Algorithms",
        description:
            "A machine learning classification project using census data to identify patterns associated with annual income levels.",
        technologies: [
            "Python",
            "Scikit-learn",
            "Pandas",
            "NumPy",
            "Matplotlib",
            "Feature Engineering",
        ],
        highlights: [
            "Performed data cleaning, EDA, and feature engineering on the UCI Census Income dataset.",
            "Compared multiple ML classifiers and applied hyperparameter optimization, achieving 95% accuracy.",
        ],
        link: "https://github.com/VimaleswarA/Income_Prediction",
        linkLabel: "View on GitHub",
        featured: false,
    },
];

export default function Projects() {
    const featuredProject = projects[0]!;
    const FeaturedIcon = featuredProject.icon;
    return (
        <section
            id="projects"
            className="relative overflow-hidden border-t-2 border-black bg-transparent px-6 py-16 lg:px-12 lg:py-20"
        >

            <div className="relative z-10 mx-auto max-w-[1300px]">

                {/* SECTION INTRO */}
                <div className="mb-12">
                    <p className="mb-4 text-xs font-black tracking-[0.22em] text-[#655F55]">
                        SELECTED WORK
                    </p>

                    <h2 className="inline-block border-b-[6px] border-[#F5D34F] pb-1 text-5xl font-black tracking-[-0.06em] sm:text-6xl">
                        Projects
                    </h2>

                    <p className="mt-5 max-w-[650px] text-lg leading-8 text-[#514D46]">
                        From intelligent applications to machine learning experiments,
                        here are some of the ideas I have brought to life.
                    </p>
                </div>

                {/* FEATURED PROJECT */}
                <motion.article
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.6 }}
                    className="group relative mb-8 border-2 border-black bg-[#FFFDF5] shadow-[7px_7px_0_#171717] transition-all duration-300 hover:-translate-y-1 hover:shadow-[10px_10px_0_#171717]"
                >
                    <div className="grid lg:grid-cols-[1fr_0.85fr]">

                        {/* FEATURED PROJECT CONTENT */}
                        <div className="p-6 sm:p-9 lg:p-10">
                            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-black text-[#8A8172]">
                                        {featuredProject.number}
                                    </span>
                                    <span
                                        className="flex h-10 w-10 items-center justify-center border-2 border-black shadow-[3px_3px_0_#171717]"
                                        style={{ backgroundColor: featuredProject.color }}
                                    >
                                        <FeaturedIcon size={21} strokeWidth={2} />
                                    </span>
                                    <span className="text-[11px] font-black tracking-[0.15em]">
                                        {featuredProject.category}
                                    </span>
                                </div>

                            </div>

                            <h3 className="text-4xl font-black tracking-[-0.05em] sm:text-5xl">
                                {featuredProject.title}
                            </h3>

                            <p className="mt-2 text-lg font-bold text-[#665F55]">
                                {featuredProject.subtitle}
                            </p>

                            <p className="mt-5 max-w-[590px] text-base leading-7 text-[#514D46]">
                                {featuredProject.description}
                            </p>

                            <div className="my-6 h-[2px] w-full bg-black/15" />

                            <p className="mb-3 text-[10px] font-black tracking-[0.18em] text-[#756E62]">
                                TECHNOLOGIES
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {featuredProject.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-full border border-black/70 px-3 py-1.5 text-xs font-bold transition-colors duration-200 hover:bg-[#F5D34F]"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <a
                                href={featuredProject.link!}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-8 inline-flex items-center gap-3 border-2 border-black bg-[#F5D34F] px-5 py-3 text-sm font-black shadow-[4px_4px_0_#171717] transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_#171717]"
                            >
                                Explore Model
                                <ArrowUpRight size={17} />
                            </a>
                        </div>

                        {/* PROJECT IMPACT PANEL */}
                        <div className="flex flex-col justify-between border-t-2 border-black bg-[#F9F2DE] p-6 sm:p-9 lg:border-l-2 lg:border-t-0 lg:p-10">
                            <div>
                                <div className="mb-7 flex items-center gap-2">
                                    <Zap size={17} className="text-[#D94368]" />
                                    <p className="text-xs font-black tracking-[0.18em]">
                                        PROJECT IMPACT
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    {(featuredProject.metrics ?? []).map((metric) => (
                                        <div
                                            key={metric.label}
                                            className="border-2 border-black bg-[#FFFDF5] p-4 shadow-[3px_3px_0_#171717] transition-transform hover:-translate-y-1"
                                        >
                                            <p className="text-3xl font-black tracking-tight sm:text-4xl">
                                                {metric.value}
                                            </p>
                                            <p className="mt-2 text-[9px] font-black tracking-[0.12em] text-[#756E62]">
                                                {metric.label}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-7 border-t-2 border-black pt-5">
                                <div className="mb-3 flex items-center gap-2">
                                    <ShieldCheck size={17} color="#239B68" strokeWidth={2.5} />
                                    <p className="text-xs font-black tracking-wider">
                                        BUILT FOR PRIVACY
                                    </p>
                                </div>
                                <p className="text-sm leading-6 text-[#514D46]">
                                    Designed for completely offline smartphone use, including
                                    devices with as little as 6 GB RAM and Android 11 version.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* HIGHLIGHTS */}
                    <div className="border-t-2 border-black bg-[#FFF9E9] px-6 py-6 sm:px-9">
                        <p className="mb-4 text-[10px] font-black tracking-[0.18em] text-[#756E62]">
                            KEY CONTRIBUTIONS
                        </p>
                        <div className="grid gap-3 md:grid-cols-3">
                            {featuredProject.highlights.map((highlight, index) => (
                                <div key={index} className="flex gap-3 text-sm leading-6 text-[#514D46]">
                                    <span className="mt-1 font-black text-[#F5D34F]">✳</span>
                                    {highlight}
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.article>

                {/* OTHER PROJECTS */}
                <div className="grid gap-7 lg:grid-cols-2">
                    {projects.slice(1).map((project, index) => {
                        const Icon = project.icon;

                        return (
                            <motion.article
                                key={project.number}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.5, delay: index * 0.12 }}
                                className="group flex flex-col border-2 border-black bg-[#FFFDF5] shadow-[6px_6px_0_#171717] transition-all duration-300 hover:-translate-y-1 hover:shadow-[9px_9px_0_#171717]"
                            >
                                <div className="flex flex-1 flex-col p-6 sm:p-8">


                                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <span className="text-sm font-black text-[#8A8172]">
                                                {project.number}
                                            </span>

                                            <span
                                                className="flex h-10 w-10 items-center justify-center border-2 border-black shadow-[3px_3px_0_#171717]"
                                                style={{ backgroundColor: project.color }}
                                            >
                                                <Icon size={21} />
                                            </span>

                                            <span className="text-[10px] font-black tracking-[0.15em]">
                                                {project.category}
                                            </span>
                                        </div>

                                    </div>

                                    <h3 className="text-3xl font-black tracking-[-0.04em]">
                                        {project.title}
                                    </h3>

                                    <p className="mt-1 text-sm font-bold text-[#665F55]">
                                        {project.subtitle}
                                    </p>

                                    <p className="mt-4 text-sm leading-7 text-[#514D46]">
                                        {project.description}
                                    </p>

                                    <div className="my-5 h-[2px] w-full bg-black/15" />

                                    <div className="mb-5 flex flex-wrap gap-2">
                                        {project.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="rounded-full border border-black/70 px-3 py-1.5 text-[11px] font-bold transition-colors hover:bg-[var(--project-color)]"
                                                style={{ "--project-color": project.color } as React.CSSProperties}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-auto space-y-3">
                                        {project.highlights.map((highlight, i) => (
                                            <div key={i} className="flex gap-3 text-sm leading-6 text-[#514D46]">
                                                <span className="font-black" style={{ color: project.color }}>
                                                    ✳
                                                </span>
                                                {highlight}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {project.link && (
                                    <div className="border-t-2 border-black p-5">
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex w-full items-center justify-between border-2 border-black px-4 py-3 text-sm font-black shadow-[3px_3px_0_#171717] transition-all hover:-translate-y-1 hover:shadow-[5px_5px_0_#171717]"
                                            style={{ backgroundColor: project.color }}
                                        >
                                            {project.linkLabel}
                                            <ArrowUpRight size={18} />
                                        </a>
                                    </div>
                                )}
                            </motion.article>
                        );
                    })}
                </div>


                {/* CLOSING LINE */}
                <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-center text-[11px] font-black tracking-[0.18em]">
                    <span>IDEAS</span>
                    <ArrowRight size={17} className="text-[#D94368]" />
                    <span>EXPERIMENTS</span>
                    <ArrowRight size={17} className="text-[#D94368]" />
                    <span>ENGINEERING</span>
                    <ArrowRight size={17} className="text-[#D94368]" />
                    <span>IMPACT</span>
                </div>

            </div>
        </section>
    );
}
