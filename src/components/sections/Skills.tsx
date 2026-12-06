import { useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "../layout/SectionWrapper";
import { downloadSkillsPdf } from "../../utils/skillsExport";
import {
    SiPython,
    SiDjango,
    SiPostgresql,
    SiJavascript,
    SiNumpy,
    SiHtml5,
    SiCss3,
    SiGithub,
    SiLinux,
    SiDocker,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { Database, Server, Brain, ShieldCheck, CheckCircle2, Star } from "lucide-react";

interface Skill {
    name: string;
    category: "Languages" | "Backend & Web" | "Databases" | "Data & ML" | "Tools & Platforms";
    icon: React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>;
    color: string;
    level: string;
    featured?: boolean;
}

const skills: Skill[] = [
    // Languages
    {
        name: "Python",
        category: "Languages",
        icon: SiPython,
        color: "#3776AB",
        level: "Core & Advanced",
        featured: true,
    },
    {
        name: "JavaScript",
        category: "Languages",
        icon: SiJavascript,
        color: "#F7DF1E",
        level: "ES6+ & Modern",
    },
    {
        name: "SQL",
        category: "Languages",
        icon: Database,
        color: "#F29111",
        level: "Queries & Joins",
    },

    // Backend & Web
    {
        name: "Django",
        category: "Backend & Web",
        icon: SiDjango,
        color: "#44B78B",
        level: "Backend & ORM",
        featured: true,
    },
    {
        name: "REST APIs",
        category: "Backend & Web",
        icon: Server,
        color: "#D4AF37",
        level: "API Architecture",
    },
    {
        name: "HTML5",
        category: "Backend & Web",
        icon: SiHtml5,
        color: "#E34F26",
        level: "Semantic Web",
    },
    {
        name: "CSS3",
        category: "Backend & Web",
        icon: SiCss3,
        color: "#264DE4",
        level: "Responsive UI",
    },

    // Databases
    {
        name: "PostgreSQL",
        category: "Databases",
        icon: SiPostgresql,
        color: "#4169E1",
        level: "Relational DB",
    },
    {
        name: "RDBMS Schema",
        category: "Databases",
        icon: Database,
        color: "#F4C430",
        level: "Design & Optimization",
    },

    // Data & ML
    {
        name: "NumPy",
        category: "Data & ML",
        icon: SiNumpy,
        color: "#4DABCF",
        level: "Array Computing",
    },
    {
        name: "NLTK (NLP)",
        category: "Data & ML",
        icon: Brain,
        color: "#F4C430",
        level: "Natural Language",
    },
    {
        name: "ML Data Operations",
        category: "Data & ML",
        icon: ShieldCheck,
        color: "#D4AF37",
        level: "Validation & 99%+ QA",
    },

    // Tools & Platforms
    {
        name: "Docker",
        category: "Tools & Platforms",
        icon: SiDocker,
        color: "#2496ED",
        level: "Containers & DevOps",
        featured: true,
    },
    {
        name: "Git & GitHub",
        category: "Tools & Platforms",
        icon: SiGithub,
        color: "#FFFFFF",
        level: "Version Control",
        featured: true,
    },
    {
        name: "Linux",
        category: "Tools & Platforms",
        icon: SiLinux,
        color: "#FCC624",
        level: "OS & Shell Scripting",
    },
    {
        name: "VS Code",
        category: "Tools & Platforms",
        icon: VscVscode,
        color: "#007ACC",
        level: "Development IDE",
    },
    {
        name: "Testing & Debugging",
        category: "Tools & Platforms",
        icon: CheckCircle2,
        color: "#22C55E",
        level: "Unit Tests & QA",
    },
];

const categories = [
    "All",
    "Languages",
    "Backend & Web",
    "Databases",
    "Data & ML",
    "Tools & Platforms",
] as const;

const SkillCard = ({ skill, onTapDownload }: { skill: Skill; onTapDownload: () => void }) => {
    const IconComponent = skill.icon;

    return (
        <button
            type="button"
            onClick={onTapDownload}
            title={`Tap to download ${skill.category} & Skills PDF directly in Chrome`}
            className={`relative w-[165px] sm:w-[185px] md:w-[200px] shrink-0 p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-3.5 group transition-all duration-300 hover:-translate-y-2 hover:scale-[1.03] active:scale-95 cursor-pointer bg-[#121212]/90 backdrop-blur-sm ${
                skill.featured
                    ? "shadow-[0_10px_30px_rgba(212,175,55,0.14)] hover:bg-[#191919] hover:shadow-[0_14px_35px_rgba(212,175,55,0.3)]"
                    : "shadow-[0_10px_30px_rgba(0,0,0,0.65)] hover:bg-[#191919] hover:shadow-[0_12px_30px_rgba(212,175,55,0.2)]"
            }`}
        >
            {/* Full Highlight Star Badge */}
            {skill.featured && (
                <div
                    className="absolute -top-2.5 -right-2.5 flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-[#FFF1B8] via-[#F4C430] to-[#D4AF37] text-[#050505] shadow-[0_0_15px_rgba(212,175,55,0.6)] z-10 transition-transform group-hover:scale-110"
                    title="Core Highlight"
                >
                    <Star size={13} className="fill-[#050505] text-[#050505]" />
                </div>
            )}

            {/* Icon Container */}
            <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center bg-black/55 group-hover:scale-110 transition-all duration-300 shadow-inner"
                style={{ color: skill.color }}
            >
                <IconComponent size={30} />
            </div>

            {/* Skill Name */}
            <h3 className="font-bold text-white text-base md:text-lg group-hover:text-[#F4C430] transition-colors leading-tight">
                {skill.name}
            </h3>

            {/* Level / Subtitle Badge */}
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.04] text-gray-400 font-mono tracking-wide">
                {skill.level}
            </span>
        </button>
    );
};

export const Skills = () => {
    const [activeTab, setActiveTab] = useState<string>("All");

    const filteredSkills = activeTab === "All"
        ? skills
        : skills.filter((skill) => skill.category === activeTab);

    const handleDownloadPdf = () => {
        downloadSkillsPdf(filteredSkills, activeTab);
    };

    // Ensure enough items per half-track so wide viewports stay seamlessly filled
    const repeatCount = Math.max(1, Math.ceil(9 / filteredSkills.length));
    const singleHalfTrack = Array.from({ length: repeatCount }, () => filteredSkills).flat();
    const durationSeconds = Math.max(26, Math.round(singleHalfTrack.length * 3.4));

    return (
        <SectionWrapper id="skills" className="bg-[#050505] py-24 md:py-32 relative overflow-hidden">
            {/* Subtle Ambient Lighting */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-[#D4AF37]/8 blur-[140px] rounded-full pointer-events-none" />

            <div className="w-full max-w-7xl mx-auto relative z-10">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="text-[#D4AF37] uppercase tracking-[0.25em] text-xs md:text-sm font-bold">
                        Technical Stack
                    </span>
                    <h2 className="text-5xl md:text-7xl font-normal font-signature text-white mt-2 mb-4 tracking-normal px-2 py-1">
                        What <span className="text-[#F4C430]">I Do</span>
                    </h2>
                    <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto rounded-full" />
                </motion.div>

                {/* Interactive Category Filter Tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap items-center justify-center gap-2.5 md:gap-3.5 mb-12"
                >
                    {categories.map((cat) => {
                        const isActive = activeTab === cat;
                        return (
                            <button
                                key={cat}
                                onClick={() => setActiveTab(cat)}
                                className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-medium transition-all duration-300 border cursor-pointer ${
                                    isActive
                                        ? "bg-gradient-to-r from-[#D4AF37] to-[#F4C430] text-[#050505] border-[#F4C430] font-bold shadow-[0_0_20px_rgba(212,175,55,0.45)]"
                                        : "bg-[#121212] text-gray-300 border-white/10 hover:border-[#D4AF37]/50 hover:text-[#FFF1B8] shadow-sm"
                                }`}
                            >
                                {cat}
                            </button>
                        );
                    })}
                </motion.div>

                {/* Skills Label (Left) + Horizontal Slow-Running Marquee (Right) */}
                <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 w-full">
                    {/* Left Side: Skills Title */}
                    <div className="shrink-0 flex items-center gap-3.5 md:pr-2">
                        <div className="hidden md:block w-[3px] h-11 bg-gradient-to-b from-[#FFF1B8] via-[#F4C430] to-[#D4AF37] rounded-full shadow-[0_0_12px_rgba(212,175,55,0.6)]" />
                        <h3 className="text-4xl sm:text-5xl font-normal font-signature tracking-normal text-[#F4C430] px-1">
                            Skills
                        </h3>
                    </div>

                    {/* Right Side: Horizontal Infinite Slow-Running Marquee */}
                    <div className="relative flex-1 min-w-0 w-full overflow-hidden skills-marquee-wrapper py-6">
                        {/* Edge Fade Overlays */}
                        <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-r from-[#050505] to-transparent z-20 pointer-events-none" />
                        <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-l from-[#050505] to-transparent z-20 pointer-events-none" />

                        <div
                            key={activeTab}
                            className="skills-marquee-track"
                            style={{ "--marquee-duration": `${durationSeconds}s` } as CSSProperties}
                        >
                            <div className="flex items-stretch gap-5 md:gap-6 pr-5 md:pr-6">
                                {singleHalfTrack.map((skill, idx) => (
                                    <SkillCard
                                        key={`a-${skill.name}-${idx}`}
                                        skill={skill}
                                        onTapDownload={handleDownloadPdf}
                                    />
                                ))}
                            </div>
                            <div className="flex items-stretch gap-5 md:gap-6 pr-5 md:pr-6" aria-hidden="true">
                                {singleHalfTrack.map((skill, idx) => (
                                    <SkillCard
                                        key={`b-${skill.name}-${idx}`}
                                        skill={skill}
                                        onTapDownload={handleDownloadPdf}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </SectionWrapper>
    );
};
