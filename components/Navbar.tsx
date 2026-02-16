"use client";

import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import clsx from "clsx";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const shouldBeScrolled = latest > 100;
        if (shouldBeScrolled !== isScrolled) {
            setIsScrolled(shouldBeScrolled);
        }
    });

    return (
        <motion.nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300",
                isScrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="flex items-center gap-4">
                {/* Ferrari Logo Placeholder - using text as per prompt logic unless asset exists */}
                <span className="font-orbitron font-bold text-xl tracking-wider text-white">
                    FERRARI
                </span>
                <span className="font-rajdhani font-light text-lg text-[--pagani-gold] tracking-widest hidden sm:block">
                    SF90 STRADALE
                </span>
            </div>

            <button
                className="
          group relative px-6 py-2 overflow-hidden
          border border-[--pagani-gold] text-[--pagani-gold]
          font-rajdhani font-medium tracking-[0.2em] text-sm uppercase
          hover:text-black transition-colors duration-300
        "
            >
                <span className="relative z-10">Inquire</span>
                <div className="absolute inset-0 bg-[--pagani-gold] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0" />
            </button>
        </motion.nav>
    );
}
