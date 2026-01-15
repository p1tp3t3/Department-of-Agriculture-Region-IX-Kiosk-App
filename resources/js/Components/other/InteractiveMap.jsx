import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Maximize2, Info } from 'lucide-react';

const floors = [
    { 
        number: 1, 
        name: "Ground Floor",
        departments: [
            { name: "Main Lobby", x: 50, y: 50, color: "bg-purple-500" },
            { name: "Information Desk", x: 50, y: 65, color: "bg-blue-500" },
            { name: "Permits Office", x: 25, y: 40, color: "bg-green-500" },
            { name: "Licensing", x: 75, y: 40, color: "bg-green-500" },
            { name: "Restrooms", x: 20, y: 75, color: "bg-gray-400" },
            { name: "Elevator", x: 80, y: 75, color: "bg-gray-600" },
        ]
    },
    { 
        number: 2, 
        name: "Second Floor",
        departments: [
            { name: "Farm Services", x: 30, y: 45, color: "bg-amber-500" },
            { name: "Crop Insurance", x: 70, y: 45, color: "bg-emerald-500" },
            { name: "Conference Room A", x: 50, y: 70, color: "bg-indigo-500" },
            { name: "Elevator", x: 80, y: 75, color: "bg-gray-600" },
        ]
    },
    { 
        number: 3, 
        name: "Third Floor",
        departments: [
            { name: "Soil Conservation", x: 35, y: 40, color: "bg-teal-500" },
            { name: "Research", x: 65, y: 40, color: "bg-rose-500" },
            { name: "Laboratory", x: 50, y: 65, color: "bg-orange-500" },
            { name: "Elevator", x: 80, y: 75, color: "bg-gray-600" },
        ]
    },
    { 
        number: 4, 
        name: "Fourth Floor",
        departments: [
            { name: "Rural Development", x: 40, y: 50, color: "bg-cyan-500" },
            { name: "Executive Offices", x: 70, y: 35, color: "bg-violet-500" },
            { name: "Elevator", x: 80, y: 75, color: "bg-gray-600" },
        ]
    },
];

export default function InteractiveMap() {
    const [selectedFloor, setSelectedFloor] = useState(0);
    const [hoveredDept, setHoveredDept] = useState(null);

    const currentFloor = floors[selectedFloor];

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#1B4332] flex items-center justify-center">
                        <Navigation className="w-5 h-5 text-[#D4A84B]" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-[#1B4332]">Interactive Map</h2>
                        <p className="text-sm text-gray-500">Find your way around the building</p>
                    </div>
                </div>
                <button className="p-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                    <Maximize2 className="w-5 h-5 text-gray-600" />
                </button>
            </div>

            {/* Floor Selector */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {floors.map((floor, index) => (
                    <button
                        key={floor.number}
                        onClick={() => setSelectedFloor(index)}
                        className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all
                            ${selectedFloor === index 
                                ? 'bg-[#1B4332] text-white shadow-lg' 
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {floor.name}
                    </button>
                ))}
            </div>

            {/* Map Display */}
            <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 h-96 border-2 border-dashed border-gray-200">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedFloor}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="relative w-full h-full"
                    >
                        {/* Floor outline */}
                        <div className="absolute inset-4 border-4 border-gray-300 rounded-xl bg-white/50" />
                        
                        {/* You Are Here marker */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.3 }}
                            className="absolute"
                            style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
                        >
                            <div className="relative">
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="w-6 h-6 bg-red-500 rounded-full absolute -top-3 -left-3"
                                />
                                <div className="w-3 h-3 bg-red-600 rounded-full border-2 border-white shadow-lg" />
                                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                                    <span className="text-xs font-semibold text-red-600 bg-white px-2 py-1 rounded-full shadow-sm">
                                        You Are Here
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Department Markers */}
                        {currentFloor.departments.map((dept, index) => (
                            <motion.div
                                key={dept.name}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="absolute cursor-pointer"
                                style={{ 
                                    left: `${dept.x}%`, 
                                    top: `${dept.y}%`,
                                    transform: 'translate(-50%, -50%)'
                                }}
                                onMouseEnter={() => setHoveredDept(dept)}
                                onMouseLeave={() => setHoveredDept(null)}
                            >
                                <div className={`w-8 h-8 ${dept.color} rounded-full border-3 border-white shadow-lg 
                                              hover:scale-125 transition-transform flex items-center justify-center`}>
                                    <MapPin className="w-4 h-4 text-white" />
                                </div>
                                
                                {/* Tooltip */}
                                {hoveredDept?.name === dept.name && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="absolute top-full mt-2 left-1/2 -translate-x-1/2 z-10"
                                    >
                                        <div className="bg-gray-900 text-white px-3 py-2 rounded-lg text-xs whitespace-nowrap shadow-xl">
                                            {dept.name}
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Legend */}
            <div className="mt-6 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                    <span className="text-gray-600">Current Location</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">Departments</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <Info className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">Hover for details</span>
                </div>
            </div>
        </div>
    );
}