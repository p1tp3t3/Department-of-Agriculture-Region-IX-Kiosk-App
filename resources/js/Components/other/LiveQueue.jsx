import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Clock, TrendingDown, AlertCircle } from 'lucide-react';

const departments = [
    { name: "Permits & Licensing", current: 23, avgWait: 15, status: "normal" },
    { name: "Farm Services", current: 12, avgWait: 8, status: "good" },
    { name: "Crop Insurance", current: 31, avgWait: 25, status: "busy" },
    { name: "Information Desk", current: 5, avgWait: 3, status: "good" },
];

export default function LiveQueue() {
    const [queueData, setQueueData] = useState(departments);

    // Simulate real-time updates
    useEffect(() => {
        const interval = setInterval(() => {
            setQueueData(prev => prev.map(dept => ({
                ...dept,
                current: Math.max(0, dept.current + Math.floor(Math.random() * 5) - 2),
                avgWait: Math.max(1, dept.avgWait + Math.floor(Math.random() * 3) - 1)
            })));
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'good': return 'bg-green-100 text-green-700 border-green-200';
            case 'normal': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'busy': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    const getStatusLabel = (status) => {
        switch (status) {
            case 'good': return 'Low Wait';
            case 'normal': return 'Moderate';
            case 'busy': return 'High Wait';
            default: return 'Unknown';
        }
    };

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#1B4332] flex items-center justify-center">
                        <Users className="w-5 h-5 text-[#D4A84B]" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-[#1B4332]">Live Wait Times</h2>
                        <p className="text-sm text-gray-500">Current queue status</p>
                    </div>
                </div>
                <motion.div
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex items-center gap-2 text-xs text-gray-400"
                >
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span>Live</span>
                </motion.div>
            </div>

            <div className="space-y-3">
                {queueData.map((dept, index) => (
                    <motion.div
                        key={dept.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        layout
                        className="p-4 rounded-xl bg-gradient-to-r from-gray-50 to-white border border-gray-100 
                                   hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="font-semibold text-[#1B4332]">{dept.name}</h3>
                            <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(dept.status)}`}>
                                {getStatusLabel(dept.status)}
                            </span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                                    <Users className="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">In Queue</p>
                                    <p className="text-lg font-bold text-[#1B4332]">{dept.current}</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                                    <Clock className="w-5 h-5 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Avg Wait</p>
                                    <p className="text-lg font-bold text-[#1B4332]">{dept.avgWait} min</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-4 p-3 rounded-xl bg-[#FEFAE0] border border-[#D4A84B]/20 flex items-start gap-3">
                <TrendingDown className="w-5 h-5 text-[#D4A84B] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-[#1B4332]">
                    <strong>Tip:</strong> Visit Information Desk for fastest service, or come back between 2-3 PM for shorter wait times.
                </p>
            </div>
        </div>
    );
}