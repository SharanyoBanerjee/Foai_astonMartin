'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Navbar() {
    const { scrollY } = useScroll();
    const background = useTransform(
        scrollY,
        [0, 100],
        ['rgba(11, 15, 20, 0)', 'rgba(11, 15, 20, 0.8)']
    );
    const backdropFilter = useTransform(
        scrollY,
        [0, 100],
        ['blur(0px)', 'blur(12px)']
    );
    const borderBottom = useTransform(
        scrollY,
        [0, 100],
        ['1px solid rgba(255, 255, 255, 0)', '1px solid rgba(255, 255, 255, 0.1)']
    );

    return (
        <motion.nav
            style={{ background, backdropFilter, borderBottom }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 transition-all duration-300"
        >
            <div className="flex items-center">
                <Link href="/" className="font-heading font-bold text-2xl tracking-widest text-white uppercase">
                    ASTON MARTIN
                </Link>
            </div>

            <button className="group relative px-6 py-2 overflow-hidden border border-white/20 hover:border-aston-green transition-colors duration-300">
                <span className="relative z-10 font-sans tracking-[0.2em] text-sm uppercase group-hover:text-white transition-colors duration-300">
                    Inquire
                </span>
                <div className="absolute inset-0 bg-aston-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </button>
        </motion.nav>
    );
}
