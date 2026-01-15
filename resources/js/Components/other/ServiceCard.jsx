import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export default function ServiceCard({ service, index, onClick }) {
    const { title, description, icon: Icon, category } = service;

    return (
        <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={onClick}
            className="w-full bg-white rounded-2xl p-6 text-left shadow-sm hover:shadow-xl 
                       transition-all duration-300 border border-gray-100 group"
        >
            <div className="flex items-start gap-5">
                {/* Icon Container */}
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-[#1B4332] to-[#2D6A4F] 
                                flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-[#D4A84B]" strokeWidth={1.5} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-[#1B4332] truncate">
                            {title}
                        </h3>
                        <span className="px-2.5 py-0.5 text-xs font-medium bg-[#95D5B2]/20 text-[#1B4332] rounded-full">
                            {category}
                        </span>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                        {description}
                    </p>
                </div>

                {/* Arrow */}
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center
                                group-hover:bg-[#D4A84B] group-hover:text-white transition-all duration-300">
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                </div>
            </div>
        </motion.button>
    );
}