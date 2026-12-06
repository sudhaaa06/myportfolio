import { motion } from "framer-motion";
import SectionWrapper from "../layout/SectionWrapper";

interface ExperienceItem {
    year: string;
    role: string;
    company?: string;
    duration: string;
    description: string;
    skills: string[];
}

const experiences: ExperienceItem[] = [
    {
        year: "2026",
        role: "Java Full Stack Developer Intern",
        company: "SYNKOC IT Services",
        duration: "Oct 2026 – Nov 2026",
        description:
            "Completed the Core Tier of the Java Full Stack virtual internship via the AICTE Internship Portal with SYNKOC IT Services, Bangalore. Independently developed and deployed the capstone project 'RentMate – A Web-Based Peer-to-Peer Rental System', implementing modular full-stack components, database workflows, and practical applied competence evaluated and approved by SYNKOC instructors.",
        skills: ["Java Full Stack", "RentMate (P2P Rental)", "Core Java", "Web Architecture", "Database Management", "AICTE Certified"],
    },
    {
        year: "2026",
        role: "Associate, ML Data Operations",
        duration: "Jun 2026 – Present",
        description:
            "Validate and manage large-scale datasets used in machine learning model training and evaluation, ensuring rigorous adherence to data quality standards. Conduct systematic root-cause analysis and comprehensive quality audits to eliminate downstream errors, maintaining a 99%+ accuracy benchmark across high-volume ML workflows.",
        skills: ["Machine Learning", "Data Operations", "Quality Audits", "Root-Cause Analysis", "Data Validation"],
    },
    {
        year: "2025",
        role: "Python Developer Intern",
        duration: "Aug 2025 – Oct 2025",
        description:
            "Designed and developed scalable backend components and REST APIs using Python, Django, JavaScript, and PostgreSQL to translate core functional requirements into reliable code. Performed rigorous testing, debugging, and issue resolution to enhance software stability and operational performance.",
        skills: ["Python", "Django", "PostgreSQL", "REST APIs", "JavaScript", "Unit Testing"],
    },
    {
        year: "2024 – 2027",
        role: "B.Tech. Information Technology",
        company: "Rathinam Technical Campus",
        duration: "CGPA 8.0",
        description:
            "Pursuing Bachelor of Technology in Information Technology at Rathinam Technical Campus with an 8.0 CGPA, focusing on software engineering, Python backend architecture, database management systems, and machine learning foundations.",
        skills: ["Information Technology", "CGPA 8.0", "Data Structures", "DBMS & SQL", "Software Engineering"],
    },
];

export const Experience = () => {
    return (
        <SectionWrapper id="experience" className="bg-[#0D0D0D] py-24 md:py-32 relative overflow-hidden">
            {/* Subtle Ambient Glow */}
            <div className="absolute top-1/3 left-10 w-[500px] h-[300px] bg-[#D4AF37]/8 blur-[130px] rounded-full pointer-events-none" />

            <div className="w-full max-w-5xl lg:max-w-6xl mx-auto relative z-10">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 md:mb-20 text-center md:text-left"
                >
                    <span className="text-[#D4AF37] uppercase tracking-[0.25em] text-xs md:text-sm font-bold">
                        Career Path
                    </span>
                    <h2 className="text-5xl md:text-7xl font-normal font-signature text-white tracking-normal mt-2 px-1 py-1">
                        Professional <span className="text-[#F4C430]">Experience</span>
                    </h2>
                    <div className="w-24 h-[2px] bg-gradient-to-r from-[#D4AF37] via-[#F4C430] to-transparent rounded-full mt-4 mx-auto md:mx-0" />
                </motion.div>

                {/* Timeline Container */}
                <div className="relative">
                    {/* Vertical Connecting Line */}
                    <div className="absolute left-[112px] md:left-[134px] top-4 bottom-4 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#D4AF37]/80 via-[#D4AF37]/25 to-transparent" />

                    <div className="space-y-12 md:space-y-16">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={exp.role + exp.year}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.15 }}
                                viewport={{ once: true }}
                                className="relative flex items-start gap-6 md:gap-10 group"
                            >
                                {/* Left Year Badge & Node */}
                                <div className="flex items-center gap-3 md:gap-4 shrink-0 pt-2">
                                    {/* Year Pill */}
                                    <span className="w-[92px] md:w-[110px] text-center px-2 py-1.5 rounded-lg bg-[#161616] border border-[#D4AF37]/30 text-gray-200 font-mono text-xs md:text-sm font-semibold tracking-wider group-hover:border-[#F4C430] group-hover:text-[#F4C430] transition-colors shadow-md whitespace-nowrap">
                                        {exp.year}
                                    </span>

                                    {/* Glowing Timeline Dot */}
                                    <div className="relative flex items-center justify-center">
                                        <div className="w-4 h-4 rounded-full bg-[#D4AF37] shadow-[0_0_15px_rgba(244,196,48,0.85)] border border-[#FFF1B8] group-hover:scale-125 transition-transform duration-300 z-10" />
                                        <div className="absolute w-7 h-7 rounded-full bg-[#D4AF37]/30 animate-ping pointer-events-none" />
                                    </div>
                                </div>

                                {/* Right Content Card */}
                                <div className="flex-1 p-6 md:p-8 lg:p-9 rounded-2xl bg-[#141414]/95 border border-white/10 hover:border-[#D4AF37]/50 hover:bg-[#191919] transition-all duration-300 shadow-[0_15px_40px_rgba(0,0,0,0.65)] backdrop-blur-sm">
                                    <div className="mb-4">
                                        <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-[#F4C430] transition-colors font-serif">
                                            {exp.role}
                                        </h3>
                                        <div className="flex flex-wrap items-center gap-3 mt-2">
                                            {exp.company && (
                                                <>
                                                    <span className="text-[#FFF1B8] font-medium text-base md:text-lg">
                                                        {exp.company}
                                                    </span>
                                                    <span className="text-[#D4AF37]/60 text-sm">•</span>
                                                </>
                                            )}
                                            <span className="text-[#F4C430] font-mono text-xs md:text-sm px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/40 font-semibold">
                                                {exp.duration}
                                            </span>
                                        </div>
                                    </div>

                                    <p className="text-gray-300 text-base md:text-lg leading-relaxed font-light mb-6">
                                        {exp.description}
                                    </p>

                                    {/* Skills Tags */}
                                    <div className="flex flex-wrap gap-2.5 pt-1">
                                        {exp.skills.map((skill) => (
                                            <span
                                                key={skill}
                                                className="text-xs md:text-sm px-3.5 py-1 rounded-full bg-white/[0.04] text-gray-300 border border-white/10 group-hover:border-[#D4AF37]/40 group-hover:text-white transition-colors shadow-sm"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </SectionWrapper>
    );
};
