"use client";

import { useTheme } from "./ThemeProvider";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useState, useRef } from "react";

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [isAnimating, setIsAnimating] = useState(false);
    const [clickPos, setClickPos] = useState({ x: 0, y: 0 });

    const toggleTheme = (e: React.MouseEvent) => {
        if (isAnimating) return;

        // Get click position for the expanding circle center
        setClickPos({ x: e.clientX, y: e.clientY });
        setIsAnimating(true);

        // Switch theme halfway through animation
        setTimeout(() => {
            setTheme(theme === "dark" ? "light" : "dark");
        }, 400);

        // End animation
        setTimeout(() => {
            setIsAnimating(false);
        }, 1000);
    };

    return (
        <>
            <button
                onClick={toggleTheme}
                className="fixed top-6 right-6 z-50 p-3 rounded-full glass hover:scale-105 transition-transform duration-300"
                aria-label="Toggle Theme"
            >
                <AnimatePresence mode="wait">
                    {theme === "dark" ? (
                        <motion.div
                            key="moon"
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 90 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Moon size={24} className="text-white" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="sun"
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 90 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Sun size={24} className="text-black" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </button>

            {/* Optical Glass Expanding Circle */}
            {isAnimating && (
                <motion.div
                    className="fixed inset-0 z-40 pointer-events-none"
                    initial={{
                        clipPath: `circle(0px at ${clickPos.x}px ${clickPos.y}px)`,
                        backgroundColor: theme === "dark" ? "#fbfbfd" : "#000000"
                    }}
                    animate={{
                        clipPath: `circle(150vw at ${clickPos.x}px ${clickPos.y}px)`
                    }}
                    transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                />
            )}
        </>
    );
}
