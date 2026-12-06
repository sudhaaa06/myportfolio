import { motion } from "framer-motion";
import SectionWrapper from "../layout/SectionWrapper";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export const Contact = () => {
    return (
        <SectionWrapper id="contact" className="bg-[#050505] relative py-28 md:py-32 overflow-hidden">
            {/* Subtle Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#D4AF37]/8 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-6xl xl:max-w-7xl mx-auto relative z-10">

                {/* Header with side gold lines */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-center gap-4 md:gap-8 mb-6"
                >
                    <div className="h-[2px] w-12 md:w-28 bg-gradient-to-r from-transparent to-[#D4AF37] rounded-full" />
                    <h2 className="text-5xl md:text-7xl font-normal font-signature text-white tracking-normal shrink-0 px-2 py-1">
                        Contact <span className="text-[#F4C430]">Me</span>
                    </h2>
                    <div className="h-[2px] w-12 md:w-28 bg-gradient-to-l from-transparent to-[#D4AF37] rounded-full" />
                </motion.div>

                {/* Staggered Collaboration Headline */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.08 }}
                    viewport={{ once: true }}
                    className="w-fit mx-auto text-left mb-14"
                >
                    <p className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif tracking-tight leading-snug">
                        <span className="block text-white">
                            <span className="text-[#D4AF37] mr-2">¬</span>Let&apos;s build something
                        </span>
                        <span className="block pl-16 sm:pl-28 md:pl-36 text-[#F4C430]">
                            useful together.
                        </span>
                    </p>
                </motion.div>

                {/* Contact Pills */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row items-center justify-center gap-5 md:gap-6 max-w-6xl mx-auto mb-16"
                >
                    {/* Email Pill */}
                    <motion.a
                        href="mailto:sudhagarmurugan06@gmail.com"
                        whileHover={{ y: -3, scale: 1.02 }}
                        className="w-full md:w-auto flex items-center justify-center md:justify-start gap-3.5 px-6 py-4 rounded-xl bg-[#121212] border border-white/10 hover:border-[#D4AF37] hover:bg-[#191919] transition-all duration-300 shadow-lg group"
                    >
                        <Mail size={18} className="text-[#D4AF37] shrink-0 group-hover:scale-110 transition-transform" />
                        <span className="text-white font-medium text-sm md:text-base tracking-wide">
                            sudhagarmurugan06@gmail.com
                        </span>
                    </motion.a>

                    {/* Phone Pill */}
                    <motion.a
                        href="tel:+916369209187"
                        whileHover={{ y: -3, scale: 1.02 }}
                        className="w-full md:w-auto flex items-center justify-center md:justify-start gap-3.5 px-6 py-4 rounded-xl bg-[#121212] border border-white/10 hover:border-[#D4AF37] hover:bg-[#191919] transition-all duration-300 shadow-lg group"
                    >
                        <Phone size={18} className="text-[#D4AF37] shrink-0 group-hover:scale-110 transition-transform" />
                        <span className="text-white font-medium text-sm md:text-base tracking-wide">
                            (+91) 6369209187
                        </span>
                    </motion.a>

                    {/* Location Pill */}
                    <motion.div
                        whileHover={{ y: -3, scale: 1.02 }}
                        className="w-full md:w-auto flex items-center justify-center md:justify-start gap-3.5 px-6 py-4 rounded-xl bg-[#121212] border border-white/10 hover:border-[#D4AF37] hover:bg-[#191919] transition-all duration-300 shadow-lg group cursor-default"
                    >
                        <MapPin size={18} className="text-[#D4AF37] shrink-0 group-hover:scale-110 transition-transform" />
                        <span className="text-white font-medium text-sm md:text-base tracking-wide">
                            Coimbatore, Tamil Nadu, India
                        </span>
                    </motion.div>
                </motion.div>

                {/* Action CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <a
                        href="mailto:sudhagarmurugan06@gmail.com"
                        className="inline-flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-[#D4AF37] via-[#F4C430] to-[#D4AF37] hover:brightness-110 text-[#050505] rounded-full font-bold text-sm md:text-base transition-all duration-300 group shadow-[0_6px_25px_rgba(212,175,55,0.4)] hover:shadow-[0_8px_35px_rgba(244,196,48,0.55)] cursor-pointer"
                    >
                        <span>Let's Connect</span>
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                </motion.div>

                {/* Footer Line */}
                <div className="mt-20 border-t border-white/10 pt-8 text-center">
                    <p className="text-gray-400 text-xs md:text-sm font-sans tracking-widest uppercase">
                        © 2026 SUDHAGAR M. ALL RIGHTS RESERVED.
                    </p>
                </div>
            </div>
        </SectionWrapper>
    );
};
