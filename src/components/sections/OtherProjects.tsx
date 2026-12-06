import { motion } from "framer-motion";
import SectionWrapper from "../layout/SectionWrapper";
import { Github, ExternalLink, Star, Brain, Sparkles, Lock, Layers } from "lucide-react";

interface Project {
    id: string;
    title: string;
    badge?: string;
    description: string;
    tags: string[];
    links: { github: string; external?: string };
    image?: string;
}

const otherProjects: Project[] = [
    {
        id: "aiworksync",
        title: "AIWorkSync",
        badge: "AI Platform",
        description: "AI-driven career growth platform with NLP-based skill matching (NLTK) to recommend personalized courses and job roles from user profiles.",
        tags: ["Python", "Django", "PostgreSQL", "NLTK", "REST APIs"],
        links: { github: "https://github.com/sudhaaa06", external: "https://github.com/sudhaaa06" }
    },
    {
        id: "busora",
        title: "Busora",
        badge: "Hackathon Project",
        description: "Smart public transit and bus navigation platform engineered during the hackathon, featuring real-time tracking, route optimization, and enhanced commuter connectivity.",
        tags: ["Python", "Flask", "IoT", "Real-Time Tracking", "Smart Transit APIs"],
        links: { github: "https://github.com/sudhaaa06/Busora", external: "https://busora.vercel.app" },
        image: "/busora.jpg"
    },
    {
        id: "aivpa",
        title: "AIVPA",
        badge: "AI Assistant",
        description: "Full-stack virtual productivity assistant featuring REST APIs for user authentication, real-time dashboard analytics, and automated task notifications.",
        tags: ["Python", "Django", "PostgreSQL", "REST APIs", "Analytics Dashboard"],
        links: { github: "https://github.com/sudhaaa06", external: "https://github.com/sudhaaa06" }
    }
];

export const OtherProjects = () => {
    return (
        <SectionWrapper id="projects" className="bg-[#0D0D0D] py-24 md:py-32 relative overflow-hidden">
            {/* Subtle Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#D4AF37]/8 blur-[140px] rounded-full pointer-events-none" />

            <div className="w-full max-w-6xl xl:max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16 md:mb-20">
                    <span className="text-[#D4AF37] uppercase tracking-[0.25em] text-xs md:text-sm font-bold">
                        Showcase
                    </span>
                    <h2 className="text-5xl md:text-7xl font-normal font-signature text-white mt-2 mb-4 tracking-normal px-2 py-1">
                        Featured <span className="text-[#F4C430]">Projects</span>
                    </h2>
                    <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto rounded-full" />
                </div>

                {/* Horizontal Projects - One by One Stack */}
                <div className="flex flex-col gap-10 lg:gap-12">
                    {otherProjects.map((project, index) => {
                        const isHackathon = project.badge?.toLowerCase().includes("hackathon");

                        return (
                            <motion.div
                                key={project.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.15 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -6 }}
                                className={`relative group rounded-3xl bg-[#141414]/95 backdrop-blur-md transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.85)] flex flex-col lg:flex-row items-stretch ${
                                    isHackathon
                                        ? "border border-[#D4AF37]/60 shadow-[0_0_35px_rgba(212,175,55,0.2)] hover:border-[#F4C430] hover:shadow-[0_0_45px_rgba(244,196,48,0.3)]"
                                        : "border border-white/10 hover:border-[#D4AF37]/50 hover:shadow-[0_0_35px_rgba(212,175,55,0.18)]"
                                }`}
                            >
                                {/* Top corner highlight for Featured Hackathon */}
                                {isHackathon && (
                                    <div
                                        className="absolute -top-3.5 -right-3.5 flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-[#FFF1B8] via-[#F4C430] to-[#D4AF37] text-[#050505] shadow-[0_0_20px_rgba(212,175,55,0.7)] border-2 border-[#050505] z-30 transition-transform group-hover:scale-110"
                                        title="Featured Hackathon Project"
                                    >
                                        <Star size={16} className="fill-[#050505] text-[#050505]" />
                                    </div>
                                )}

                                {/* Left Side: Visual Project Preview Mockup */}
                                <div className="w-full lg:w-[48%] xl:w-[46%] p-6 sm:p-8 flex items-center justify-center bg-black/50 border-b lg:border-b-0 lg:border-r border-white/10 relative rounded-t-3xl lg:rounded-tr-none lg:rounded-l-3xl">
                                    {project.image ? (
                                        /* Real Image Preview (Busora) */
                                        <div className="w-full h-full min-h-[240px] sm:min-h-[280px] lg:min-h-[300px] rounded-2xl overflow-hidden border border-white/10 bg-[#080808] flex flex-col shadow-xl relative group/preview">
                                            {/* Browser Window Header */}
                                            <div className="flex items-center justify-between px-4 py-2.5 bg-[#161616] border-b border-white/10">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                                                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                                                </div>
                                                <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-md bg-black/70 border border-white/10 text-[11px] font-mono text-gray-300">
                                                    <Lock size={10} className="text-[#D4AF37]" />
                                                    <span>busora.vercel.app</span>
                                                </div>
                                                <div className="w-8" />
                                            </div>

                                            {/* Screenshot display */}
                                            <div className="relative flex-1 overflow-hidden">
                                                <img
                                                    src={project.image}
                                                    alt={`${project.title} Preview`}
                                                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                                                {/* Hover Action Overlay */}
                                                <a
                                                    href={project.links.external || project.links.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="absolute inset-0 bg-black/65 backdrop-blur-sm opacity-0 group-hover/preview:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2"
                                                >
                                                    <span className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F4C430] text-[#050505] font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2 transform hover:scale-105 transition-transform">
                                                        <span>Preview App</span>
                                                        <ExternalLink size={14} />
                                                    </span>
                                                </a>
                                            </div>
                                        </div>
                                    ) : project.id === "aiworksync" ? (
                                        /* AIWorkSync Interactive Mockup */
                                        <div className="w-full h-full min-h-[240px] sm:min-h-[280px] lg:min-h-[300px] rounded-2xl overflow-hidden border border-white/10 bg-[#080808] flex flex-col shadow-xl relative p-5 justify-between">
                                            <div className="flex items-center justify-between pb-3 border-b border-white/10">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                                                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                                                </div>
                                                <span className="text-[11px] font-mono text-gray-400">aiworksync.engine</span>
                                                <Brain size={16} className="text-[#D4AF37]" />
                                            </div>

                                            <div className="space-y-3 my-auto py-2">
                                                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between">
                                                    <div>
                                                        <span className="text-[11px] text-gray-400 block font-mono">Semantic Matching</span>
                                                        <span className="text-base font-bold text-white">Backend & AI Specialist</span>
                                                    </div>
                                                    <span className="text-xl font-bold font-serif text-[#F4C430]">98%</span>
                                                </div>

                                                <div className="p-3 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center gap-2.5">
                                                    <Sparkles size={16} className="text-[#F4C430] shrink-0" />
                                                    <span className="text-xs text-gray-200 font-medium">NLTK natural language profile analysis</span>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between text-[11px] font-mono text-gray-500 pt-2 border-t border-white/10">
                                                <span>Engine: Python & Django</span>
                                                <span className="text-[#F4C430] font-medium">● Online</span>
                                            </div>
                                        </div>
                                    ) : (
                                        /* AIVPA Interactive Mockup */
                                        <div className="w-full h-full min-h-[240px] sm:min-h-[280px] lg:min-h-[300px] rounded-2xl overflow-hidden border border-white/10 bg-[#080808] flex flex-col shadow-xl relative p-5 justify-between">
                                            <div className="flex items-center justify-between pb-3 border-b border-white/10">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                                                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                                                </div>
                                                <span className="text-[11px] font-mono text-gray-400">aivpa.analytics</span>
                                                <Layers size={16} className="text-[#D4AF37]" />
                                            </div>

                                            <div className="space-y-3 my-auto py-2">
                                                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between">
                                                    <div>
                                                        <span className="text-[11px] text-gray-400 block font-mono">REST API Engine</span>
                                                        <span className="text-base font-bold text-white">Task Notification Hub</span>
                                                    </div>
                                                    <span className="text-xs font-mono px-2 py-1 rounded bg-[#D4AF37]/15 text-[#F4C430] border border-[#D4AF37]/40 font-semibold">200 OK</span>
                                                </div>

                                                <div className="grid grid-cols-2 gap-2 text-center">
                                                    <div className="p-2 rounded-xl bg-white/[0.03] border border-white/10">
                                                        <span className="text-[10px] text-gray-400 font-mono block">Auth System</span>
                                                        <span className="text-xs font-bold text-white">JWT Token</span>
                                                    </div>
                                                    <div className="p-2 rounded-xl bg-white/[0.03] border border-white/10">
                                                        <span className="text-[10px] text-gray-400 font-mono block">Latency</span>
                                                        <span className="text-xs font-bold text-[#F4C430]">18ms</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between text-[11px] font-mono text-gray-500 pt-2 border-t border-white/10">
                                                <span>Database: PostgreSQL</span>
                                                <span className="text-[#F4C430] font-medium">● Connected</span>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Right Side: Content Details & Actions */}
                                <div className="w-full lg:w-[52%] xl:w-[54%] p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                                    <div>
                                        {/* Header Row: Title & Badge */}
                                        <div className="flex flex-wrap items-center gap-3 mb-3">
                                            <a
                                                href={project.links.external || project.links.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`text-2xl sm:text-3xl lg:text-4xl font-bold font-serif tracking-tight transition-all duration-300 ${
                                                    isHackathon
                                                        ? "bg-gradient-to-r from-[#FFF1B8] via-[#F4C430] to-[#D4AF37] bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(212,175,55,0.4)] hover:brightness-110"
                                                        : "text-white group-hover:text-[#F4C430]"
                                                }`}
                                            >
                                                {project.title}
                                            </a>
                                            {project.badge && (
                                                <span
                                                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase font-mono font-bold tracking-wider ${
                                                        isHackathon
                                                            ? "bg-[#D4AF37]/15 border border-[#D4AF37]/60 text-[#F4C430] shadow-[0_0_15px_rgba(212,175,55,0.25)]"
                                                            : "bg-white/5 text-[#D4AF37] border border-[#D4AF37]/30"
                                                    }`}
                                                >
                                                    {isHackathon && <Star size={11} className="fill-[#F4C430] text-[#F4C430] shrink-0" />}
                                                    {project.badge}
                                                </span>
                                            )}
                                        </div>

                                        {/* Description */}
                                        <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light mb-6">
                                            {project.description}
                                        </p>

                                        {/* Tech Stack Tags */}
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {project.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-gray-300 font-mono text-xs group-hover:border-[#D4AF37]/40 transition-colors"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex flex-wrap items-center gap-3.5 pt-5 border-t border-white/10">
                                        {project.links.external && (
                                            <a
                                                href={project.links.external}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4C430] hover:brightness-110 text-[#050505] font-bold text-xs sm:text-sm transition-all duration-300 shadow-md hover:shadow-[0_0_20px_rgba(212,175,55,0.45)] cursor-pointer"
                                            >
                                                <ExternalLink size={15} />
                                                <span>Live Demo</span>
                                                {project.image && <span className="w-1.5 h-1.5 rounded-full bg-[#050505] animate-pulse ml-0.5" />}
                                            </a>
                                        )}
                                        {project.links.github && (
                                            <a
                                                href={project.links.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 text-gray-200 border border-white/15 hover:border-[#D4AF37]/60 font-medium text-xs sm:text-sm transition-all duration-300 shadow-sm cursor-pointer"
                                            >
                                                <Github size={15} />
                                                <span>GitHub Code</span>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </SectionWrapper>
    );
};
