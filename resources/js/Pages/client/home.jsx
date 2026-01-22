import { motion } from "framer-motion"
import { Wheat, ChevronDown, ClipboardList, Building2 } from 'lucide-react';
import logo from '@/images/logo.png'
import React from 'react';
import GuestLayout from "@/Layouts/guest-layout";  
import { router } from "@inertiajs/react";

const Home = (props) => {
    return (
        <GuestLayout>
            <div>
                <section>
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
                                <div className="w-[13rem] h-[13rem] rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                                    <img src={logo} alt="" srcset="" className='w-[11rem] h-[11rem]' />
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
                                <motion.h1
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="text-2xl md:text-2xl font-semibold text-white mb-8"
                                >
                                    Region IX
                                </motion.h1>
                            </motion.h1>

                            

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                className="text-white/70 text-xl font-light max-w-xl mx-auto mb-12"
                            >
                                Cultivating prosperity, nourishing communities
                            </motion.p>

                            <div className="flex gap-3 justify-center">
                                {/* CTA Button */}
                                <motion.button
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.7 }}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-12 py-5 bg-[#D4A84B] text-[#1B4332] font-semibold text-lg rounded-xl 
                                            hover:bg-[#E5BA5C] transition-all duration-300 w-[17rem] shadow-2xl shadow-[#D4A84B]/30"
                                    onClick={() => router.visit('/services/internal')}
                                >
                                    <div>
                                        <div>
                                            <ClipboardList className="w-[10rem] h-[10rem] mx-auto mb-1" />
                                        </div>
                                        <div>
                                            View Services
                                        </div>
                                    </div>
                                </motion.button>
                                {/* CTA Button */}
                                <motion.button
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.7 }}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-12 py-5 bg-[#D4A84B] text-[#1B4332] font-semibold text-lg rounded-xl 
                                            hover:bg-[#E5BA5C] transition-all duration-300 w-[17rem] shadow-2xl shadow-[#D4A84B]/30"
                                    onClick={() => router.visit('/overview/basic-info')}
                                >
                                    <div>
                                        <div>
                                            <Building2 className="w-[10rem] h-[10rem] mx-auto mb-1" />
                                        </div>
                                        <div>
                                            View Organization Overview
                                        </div>
                                    </div>
                                </motion.button>
                            </div>
                        </motion.div>


                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4A84B] to-transparent" />
                    </div>
                </section>
            </div>
        </GuestLayout>
    )
}

export default Home

/*
<section>
                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mb-8"
                    >
                        <NewsCarousel />
                    </motion.section>
                </section>
                <section>
                    <div className="w-full">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="lg:col-span-2 space-y-8"
                        >
                            <ServicesGrid />
                            <InteractiveMap />
                            <DepartmentDirectory />
                            <StaffDirectory />
                            <FAQ />
                            <FormsLibrary />
                            <EventsCalendar />
                        </motion.div>
                    </div>
                </section>
                <section>
                    <motion.footer
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-12 pb-8 text-center"
                    >
                        <p className="text-gray-400 text-sm">
                            This kiosk will reset after 2 minutes of inactivity
                        </p>
                        <p className="text-gray-300 text-xs mt-2">
                            © 2024 Department of Agriculture. All rights reserved.
                        </p>
                    </motion.footer>
                </section> */