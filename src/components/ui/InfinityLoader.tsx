import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface InfinityLoaderProps {
    onEnter: () => void;
}

export const InfinityLoader = ({ onEnter }: InfinityLoaderProps) => {
    const [isExiting, setIsExiting] = useState(false);
    const onEnterRef = useRef(onEnter);
    onEnterRef.current = onEnter;

    useEffect(() => {
        let exitTimer: ReturnType<typeof setTimeout> | undefined;

        const autoEnterTimer = setTimeout(() => {
            setIsExiting(true);
            exitTimer = setTimeout(() => {
                onEnterRef.current();
            }, 600);
        }, 2000);

        return () => {
            clearTimeout(autoEnterTimer);
            if (exitTimer) clearTimeout(exitTimer);
        };
    }, []);

    return (
        <AnimatePresence>
            {!isExiting && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] select-none overflow-hidden px-4"
                >
                    {/* Ambient Background Glows */}
                    <div className="absolute w-[500px] h-[300px] bg-[#D4AF37]/15 blur-[130px] rounded-full pointer-events-none -z-10 animate-pulse" />
                    <div className="absolute w-[300px] h-[300px] bg-[#F4C430]/10 blur-[100px] rounded-full pointer-events-none -z-10" />

                    {/* Central Loader & Tagline Container */}
                    <div className="relative flex flex-col items-center text-center">

                        {/* 4-Dot Gold Loading Logo */}
                        <motion.div
                            initial={{ scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="relative mb-7 flex items-center justify-center p-4"
                        >
                            <div className="loader" />
                        </motion.div>

                        {/* Tagline */}
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25, duration: 0.6 }}
                            className="font-serif text-sm sm:text-base md:text-lg tracking-[0.22em] text-[#F4C430] uppercase font-semibold drop-shadow-[0_0_12px_rgba(212,175,55,0.45)]"
                        >
                            Explore My Professional !!
                        </motion.p>

                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
