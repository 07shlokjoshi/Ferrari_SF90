"use client";

import { motion } from "framer-motion";

export function SpecsSection() {
    const specs = [
        { label: "0-100 km/h", value: "2.5s" },
        { label: "0-200 km/h", value: "6.7s" },
        { label: "Max Speed", value: "340 km/h" },
        { label: "Dry Weight", value: "1570 kg" },
        { label: "Fiorano Lap", value: "1'19\"" },
        { label: "Engine", value: "4.0L V8" }
    ];

    return (
        <section className="bg-[--pagani-black] py-32 px-6 md:px-20 border-t border-[--carbon-gray]">
            <div className="max-w-7xl mx-auto">
                <h2 className="font-orbitron text-5xl md:text-7xl mb-20 text-white uppercase opacity-90">
                    Technical <span className="text-[--pagani-gold]">Data</span>
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-16 gap-x-8">
                    {specs.map((spec, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="border-l border-[--carbon-gray] pl-6"
                        >
                            <h3 className="font-rajdhani text-neutral-400 uppercase tracking-widest text-sm mb-2">{spec.label}</h3>
                            <p className="font-orbitron text-3xl md:text-4xl text-white">{spec.value}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function FeaturesSection() {
    return (
        <section className="bg-[--carbon-gray] py-32 px-6 md:px-20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center">
                <div className="flex-1 z-10">
                    <h2 className="font-orbitron text-4xl md:text-6xl mb-8 text-white uppercase">
                        Active <span className="text-transparent bg-clip-text bg-gradient-to-r from-[--pagani-gold] to-[--bright-gold]">Aerodynamics</span>
                    </h2>
                    <p className="font-rajdhani text-xl text-neutral-300 leading-relaxed mb-8">
                        The shutdown Gurney, a patented active system located at the rear of the car, regulates the air flow over the upper body, reducing drag at high speeds with low lateral dynamics loads and increasing downforce in corners, under braking and during changes of direction.
                    </p>
                    <button className="border border-white/20 px-8 py-3 font-rajdhani hover:bg-white hover:text-black transition-colors uppercase tracking-widest text-sm">
                        Read Technology
                    </button>
                </div>
                <div className="flex-1 w-full bg-black/30 h-[400px] flex items-center justify-center border border-white/5">
                    <span className="font-rajdhani text-neutral-600 tracking-widest">AERODYNAMICS VISUALIZATION</span>
                </div>
            </div>
        </section>
    )
}

export function Footer() {
    return (
        <footer className="bg-black py-20 px-6 md:px-20 border-t border-[--pagani-gold]/30">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
                <div>
                    <h2 className="font-orbitron text-2xl tracking-widest text-white mb-6">FERRARI</h2>
                    <div className="flex gap-6 text-neutral-500 font-rajdhani text-sm uppercase">
                        <a href="#" className="hover:text-[--pagani-gold] transition-colors">Legal</a>
                        <a href="#" className="hover:text-[--pagani-gold] transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-[--pagani-gold] transition-colors">Cookie Policy</a>
                        <a href="#" className="hover:text-[--pagani-gold] transition-colors">Accessibility</a>
                    </div>
                </div>
                <div className="flex flex-col items-end">
                    <button className="bg-[--pagani-gold] text-black font-rajdhani font-bold px-8 py-3 uppercase tracking-widest hover:bg-white transition-colors mb-4">
                        Configurator
                    </button>
                    <p className="text-neutral-600 text-xs font-rajdhani uppercase">
                        © 2024 Ferrari S.p.A - A company under Italian law - VAT 00159560366
                    </p>
                </div>
            </div>
        </footer>
    )
}
