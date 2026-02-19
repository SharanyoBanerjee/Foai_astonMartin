'use client';

import { motion, useTransform, MotionValue } from 'framer-motion';

interface ValhallaExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function ValhallaExperience({ scrollYProgress }: ValhallaExperienceProps) {
    // --- HERO PHASE (0% - 33%) ---
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
    const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);

    // --- DESIGN PHASE (33% - 66%) ---
    const designOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
    const designY = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [50, 0, 0, -50]);

    // --- ENGINE PHASE (66% - 100%) ---
    const engineOpacity = useTransform(scrollYProgress, [0.65, 0.75, 1], [0, 1, 1]);
    const engineY = useTransform(scrollYProgress, [0.65, 0.75], [50, 0]);


    return (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-center w-full h-full px-6 md:px-24">

            {/* HERO SECTION */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center"
            >
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="font-heading text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-wider bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent"
                >
                    Valhalla
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="font-sans text-xl md:text-2xl text-aston-green uppercase tracking-[0.3em] mt-4"
                >
                    The Master of Flight
                </motion.p>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="mt-12"
                >
                    <p className="font-heading text-3xl md:text-4xl text-white mb-2">$800,000</p>
                    <div className="h-[1px] w-24 bg-aston-green mx-auto mb-6" />
                </motion.div>
            </motion.div>


            {/* DESIGN SECTION */}
            <motion.div
                style={{ opacity: designOpacity, y: designY }}
                className="absolute left-6 md:left-24 max-w-xl"
            >
                <div className="border-l-2 border-aston-green pl-6 py-2">
                    <h2 className="font-heading text-4xl md:text-6xl uppercase mb-6 text-white">
                        Design
                    </h2>
                    <div className="space-y-4 font-sans text-lg md:text-xl text-gray-300 font-light tracking-wide">
                        <p>Aston Martin’s hybrid hypercar masterpiece.</p>
                        <p>Carbon-fiber monocoque construction.</p>
                        <p>F1-inspired aerodynamics.</p>
                        <p>Sculpted surfaces engineered for airflow precision.</p>
                    </div>
                </div>
            </motion.div>

            {/* ENGINE SECTION */}
            <motion.div
                style={{ opacity: engineOpacity, y: engineY }}
                className="absolute right-6 md:right-24 text-right max-w-xl"
            >
                <div className="border-r-2 border-aston-green pr-6 py-2">
                    <h2 className="font-heading text-4xl md:text-6xl uppercase mb-6 text-white">
                        Powertrain
                    </h2>
                    <div className="space-y-6">
                        <div>
                            <p className="font-sans text-sm text-aston-green uppercase tracking-widest mb-1">Engine</p>
                            <p className="font-heading text-2xl md:text-3xl">4.0L Twin-Turbo V8 Hybrid</p>
                        </div>
                        <div>
                            <p className="font-sans text-sm text-aston-green uppercase tracking-widest mb-1">Power</p>
                            <p className="font-heading text-4xl md:text-5xl text-white font-bold">937 HP</p>
                            <p className="font-sans text-sm text-gray-400">Combined Output</p>
                        </div>
                    </div>
                </div>
            </motion.div>

        </div>
    );
}
