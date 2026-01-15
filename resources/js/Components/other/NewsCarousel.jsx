import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Newspaper, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

const newsItems = [
    {
        id: 1,
        title: "New Grant Program for Sustainable Farming",
        summary: "Applications now open for the 2024 Sustainable Agriculture Grant Program. Up to $50,000 available for qualifying farms.",
        date: "January 15, 2024",
        category: "Grants",
        image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&q=80"
    },
    {
        id: 2,
        title: "Drought Relief Assistance Available",
        summary: "Emergency assistance programs activated for farmers affected by recent drought conditions in the eastern region.",
        date: "January 12, 2024",
        category: "Emergency",
        image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80"
    },
    {
        id: 3,
        title: "Agricultural Census 2024",
        summary: "The 2024 Agricultural Census is underway. All farm operators are encouraged to participate by March 31st.",
        date: "January 10, 2024",
        category: "Census",
        image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80"
    },
    {
        id: 4,
        title: "Free Soil Testing Program Extended",
        summary: "Due to popular demand, our free soil testing program has been extended through the end of February.",
        date: "January 8, 2024",
        category: "Programs",
        image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80"
    },
];

export default function NewsCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % newsItems.length);
        }, 8000);
        return () => clearInterval(timer);
    }, []);

    const goNext = () => setCurrentIndex((prev) => (prev + 1) % newsItems.length);
    const goPrev = () => setCurrentIndex((prev) => (prev - 1 + newsItems.length) % newsItems.length);

    return (
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#1B4332] flex items-center justify-center">
                        <Newspaper className="w-5 h-5 text-[#D4A84B]" />
                    </div>
                    <h2 className="text-xl font-semibold text-[#1B4332]">News & Announcements</h2>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={goPrev}
                        className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5 text-gray-600" />
                    </button>
                    <button
                        onClick={goNext}
                        className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                    >
                        <ChevronRight className="w-5 h-5 text-gray-600" />
                    </button>
                </div>
            </div>

            {/* Carousel Content */}
            <div className="relative h-80">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.4 }}
                        className="absolute inset-0 flex"
                    >
                        <div 
                            className="w-2/5 bg-cover bg-center"
                            style={{ backgroundImage: `url(${newsItems[currentIndex].image})` }}
                        >
                            <div className="h-full bg-gradient-to-r from-transparent to-white/20" />
                        </div>
                        <div className="w-3/5 p-8 flex flex-col justify-center">
                            <span className="inline-flex w-fit px-3 py-1 text-xs font-medium bg-[#95D5B2]/20 text-[#1B4332] rounded-full mb-4">
                                {newsItems[currentIndex].category}
                            </span>
                            <h3 className="text-2xl font-semibold text-[#1B4332] mb-3 leading-tight">
                                {newsItems[currentIndex].title}
                            </h3>
                            <p className="text-gray-500 leading-relaxed mb-4">
                                {newsItems[currentIndex].summary}
                            </p>
                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                <Calendar className="w-4 h-4" />
                                {newsItems[currentIndex].date}
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Progress Dots */}
            <div className="p-4 border-t border-gray-100 flex items-center justify-center gap-2">
                {newsItems.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                            index === currentIndex 
                                ? 'w-8 bg-[#D4A84B]' 
                                : 'w-2 bg-gray-200 hover:bg-gray-300'
                        }`}
                    />
                ))}
            </div>
        </div>
    );
}