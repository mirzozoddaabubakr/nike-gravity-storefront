"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    return (
        <motion.button
            onClick={toggleTheme}
            className="relative w-14 h-8 rounded-full bg-secondary/50 border border-white/10 flex items-center p-1 transition-colors duration-500 overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title={theme === "dark" ? "Switch to Radiation (Red)" : "Switch to Nebula (Lime)"}
        >
            {/* Background Glow */}
            <div className={`absolute inset-0 transition-opacity duration-500 opacity-20 ${theme === 'dark' ? 'bg-accent' : 'bg-[#FF3131]'}`} />
            
            <motion.div
                className={`w-6 h-6 rounded-full flex items-center justify-center relative z-10 shadow-lg`}
                animate={{
                    x: theme === "dark" ? 0 : 24,
                }}
                transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 30
                }}
                style={{
                    backgroundColor: theme === "dark" ? "#CBFB5E" : "#FF3131"
                }}
            >
                <AnimatePresence mode="wait">
                    {theme === "dark" ? (
                        <motion.div
                            key="lime"
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 90 }}
                            className="w-3 h-3 bg-black rounded-full"
                        />
                    ) : (
                        <motion.div
                            key="red"
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 90 }}
                            className="w-3 h-3 bg-white rounded-sm rotate-45"
                        />
                    )}
                </AnimatePresence>
            </motion.div>
            
            <div className="absolute inset-0 pointer-events-none flex items-center justify-between px-2 text-[8px] font-black uppercase tracking-tighter mix-blend-difference">
                <span>N</span>
                <span>R</span>
            </div>
        </motion.button>
    );
}
