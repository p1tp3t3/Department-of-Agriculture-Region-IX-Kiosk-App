import React from 'react';
import { motion } from 'framer-motion';
import { Wheat, ChevronDown } from 'lucide-react';
import logo from '@/images/logo.png'

export default function WelcomeHero({ onExplore }) {
    return (
        <div className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#1B4332] via-[#2D6A4F] to-[#40916C]">
            {/* Decorative Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#D4A84B]/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#95D5B2]/10 rounded-full blur-3xl" />
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-2xl" />
            </div>

            {/* Floating Wheat Icons */}
            <motion.div
                className="absolute top-20 right-20 text-[#D4A84B]/20"
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
                <Wheat size={120} strokeWidth={1} />
            </motion.div>
            <motion.div
                className="absolute bottom-32 left-16 text-[#95D5B2]/20"
                animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
                <Wheat size={80} strokeWidth={1} />
            </motion.div>

            {/* Main Content */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 text-center px-8"
            >
                {/* Logo/Emblem */}
                <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mb-8 flex justify-center"
                >
                    <div className="w-28 h-28 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                        <img src={logo} alt="" srcset="" className='w-24 h-24' />
                    </div>
                </motion.div>

                {/* Title */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-[#D4A84B] font-medium tracking-[0.3em] uppercase text-sm mb-4"
                >
                    Welcome to the
                </motion.p>
                
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-5xl md:text-7xl font-light text-white mb-4 tracking-tight"
                >
                    Department of
                </motion.h1>
                
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-5xl md:text-7xl font-semibold text-white mb-8"
                >
                    Agriculture
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-white/70 text-xl font-light max-w-xl mx-auto mb-12"
                >
                    Cultivating prosperity, nourishing communities
                </motion.p>

                {/* CTA Button */}
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onExplore}
                    className="px-12 py-5 bg-[#D4A84B] text-[#1B4332] font-semibold text-lg rounded-full 
                               hover:bg-[#E5BA5C] transition-all duration-300 shadow-2xl shadow-[#D4A84B]/30"
                >
                    Touch to Begin
                </motion.button>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-white/40"
                >
                    <ChevronDown size={32} />
                </motion.div>
            </motion.div>

            {/* Bottom Accent Line */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4A84B] to-transparent" />
        </div>
    );
}