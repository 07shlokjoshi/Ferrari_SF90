"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import { carData } from "@/data/carData";

interface HUDProps {
    scrollProgress: MotionValue<number>;
}

export default function HUDExperienceOverlay({ scrollProgress }: HUDProps) {
    // Phase 1: Hero (0 - 0.25)
    const heroOpacity = useTransform(scrollProgress, [0, 0.15, 0.25], [1, 1, 0]);
    const heroScale = useTransform(scrollProgress, [0, 0.25], [1, 0.9]);
    const heroY = useTransform(scrollProgress, [0, 0.25], [0, -50]);

    // Phase 2: Design (0.35 - 0.6)
    const designOpacity = useTransform(
        scrollProgress,
        [0.35, 0.45, 0.6, 0.7],
        [0, 1, 1, 0]
    );
    const designX = useTransform(scrollProgress, [0.35, 0.45], [-50, 0]);

    // Phase 3: Powertrain (0.7 - 1.0)
    const powerOpacity = useTransform(scrollProgress, [0.75, 0.85, 1], [0, 1, 1]);
    const powerX = useTransform(scrollProgress, [0.75, 0.85], [50, 0]);

    return (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-center">
            {/* PHASE 1: HERO */}
            <motion.div
                style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center"
            >
                <h1 className="font-orbitron font-bold text-6xl md:text-8xl tracking-tighter uppercase mb-4 drop-shadow-2xl">
                    {carData.hero.title}
                </h1>
                <div className="flex items-center gap-4">
                    <div className="h-[1px] w-12 bg-[--pagani-gold]"></div>
                    <p className="font-rajdhani text-2xl tracking-[0.2em] text-[--pagani-gold]">
                        {carData.hero.price}
                    </p>
                    <div className="h-[1px] w-12 bg-[--pagani-gold]"></div>
                </div>
                <p className="mt-8 font-rajdhani text-sm tracking-widest text-neutral-400 animate-pulse">
                    SCROLL TO EXPLORE
                </p>
            </motion.div>

            {/* PHASE 2: DESIGN */}
            <motion.div
                style={{ opacity: designOpacity, x: designX }}
                className="absolute left-10 md:left-20 top-1/3 max-w-md"
            >
                <div className="border-l-2 border-[--pagani-gold] pl-6 py-2">
                    <h2 className="font-orbitron text-4xl mb-4 text-white uppercase">
                        {carData.design.title}
                    </h2>
                    <p className="font-rajdhani text-lg leading-relaxed text-neutral-300">
                        {carData.design.text}
                    </p>
                </div>
            </motion.div>

            {/* PHASE 3: POWERTRAIN */}
            <motion.div
                style={{ opacity: powerOpacity, x: powerX }}
                className="absolute right-10 md:right-20 top-1/3 max-w-md text-right"
            >
                <h2 className="font-orbitron text-4xl mb-6 text-white uppercase border-b border-[--pagani-gold] pb-2 inline-block">
                    {carData.powertrain.title}
                </h2>
                <div className="space-y-6">
                    {carData.powertrain.specs.map((spec, i) => (
                        <div key={i} className="flex flex-col gap-1">
                            <span className="font-rajdhani text-neutral-400 text-sm tracking-widest uppercase">
                                {spec.label}
                            </span>
                            <span className="font-orbitron text-2xl text-white">
                                {spec.value}
                            </span>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* GLOBAL HUD ELEMENTS */}
            <div className="absolute bottom-10 left-10 text-[--pagani-gold] font-rajdhani text-xs flex gap-4">
                <span>EST. 2019</span>
                <span>MARANELLO, IT</span>
            </div>
            <div className="absolute bottom-10 right-10 text-neutral-500 font-rajdhani text-xs flex gap-4">
                <span>SCROLL DRIVEN SEQUENCE</span>
                <span>V 1.0</span>
            </div>
        </div>
    );
}
