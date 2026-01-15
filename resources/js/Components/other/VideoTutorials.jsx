import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, Play, Clock, X } from 'lucide-react';

const tutorials = [
    {
        id: 1,
        title: "How to Apply for Farm Loans",
        duration: "5:30",
        thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80",
        description: "Step-by-step guide to applying for agricultural loans"
    },
    {
        id: 2,
        title: "Understanding Crop Insurance",
        duration: "8:15",
        thumbnail: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=80",
        description: "Learn about crop insurance options and coverage"
    },
    {
        id: 3,
        title: "Organic Certification Process",
        duration: "6:45",
        thumbnail: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&q=80",
        description: "Everything you need to know about going organic"
    },
    {
        id: 4,
        title: "Soil Testing Basics",
        duration: "4:20",
        thumbnail: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=400&q=80",
        description: "How to properly collect and submit soil samples"
    },
];

export default function VideoTutorials() {
    const [selectedVideo, setSelectedVideo] = useState(null);

    return (
        <>
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-[#1B4332] flex items-center justify-center">
                        <Video className="w-5 h-5 text-[#D4A84B]" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-[#1B4332]">Video Tutorials</h2>
                        <p className="text-sm text-gray-500">Learn how to use our services</p>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                    {tutorials.map((video, index) => (
                        <motion.div
                            key={video.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => setSelectedVideo(video)}
                            className="group cursor-pointer"
                        >
                            <div className="relative overflow-hidden rounded-xl mb-3">
                                <img 
                                    src={video.thumbnail} 
                                    alt={video.title}
                                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors 
                                              flex items-center justify-center">
                                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center 
                                                  group-hover:scale-110 transition-transform">
                                        <Play className="w-5 h-5 text-[#1B4332] ml-1" fill="currentColor" />
                                    </div>
                                </div>
                                <div className="absolute top-2 right-2 px-2 py-1 bg-black/70 rounded text-xs text-white flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {video.duration}
                                </div>
                            </div>
                            <h4 className="font-semibold text-[#1B4332] text-sm group-hover:text-[#2D6A4F] transition-colors">
                                {video.title}
                            </h4>
                            <p className="text-xs text-gray-500 mt-1">{video.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Video Modal */}
            <AnimatePresence>
                {selectedVideo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedVideo(null)}
                        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-8"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-2xl overflow-hidden max-w-3xl w-full"
                        >
                            <div className="relative">
                                <img 
                                    src={selectedVideo.thumbnail} 
                                    alt={selectedVideo.title}
                                    className="w-full h-80 object-cover"
                                />
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                                        <Play className="w-7 h-7 text-[#1B4332] ml-1" fill="currentColor" />
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedVideo(null)}
                                    className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-[#1B4332] mb-2">
                                    {selectedVideo.title}
                                </h3>
                                <p className="text-gray-600">{selectedVideo.description}</p>
                                <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
                                    <Clock className="w-4 h-4" />
                                    <span>{selectedVideo.duration}</span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}