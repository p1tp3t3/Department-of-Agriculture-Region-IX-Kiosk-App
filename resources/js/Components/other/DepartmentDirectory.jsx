import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Users } from 'lucide-react';

const departments = [
    { 
        name: "Permits & Licensing", 
        floor: "1st Floor", 
        room: "101-105",
        hours: "8:00 AM - 5:00 PM",
        phone: "(555) 123-4567"
    },
    { 
        name: "Farm Services Agency", 
        floor: "2nd Floor", 
        room: "201-210",
        hours: "8:00 AM - 4:30 PM",
        phone: "(555) 123-4568"
    },
    { 
        name: "Crop Insurance", 
        floor: "2nd Floor", 
        room: "215-220",
        hours: "9:00 AM - 5:00 PM",
        phone: "(555) 123-4569"
    },
    { 
        name: "Soil Conservation", 
        floor: "3rd Floor", 
        room: "301-308",
        hours: "8:00 AM - 4:00 PM",
        phone: "(555) 123-4570"
    },
    { 
        name: "Agricultural Research", 
        floor: "3rd Floor", 
        room: "320-330",
        hours: "8:30 AM - 5:00 PM",
        phone: "(555) 123-4571"
    },
    { 
        name: "Rural Development", 
        floor: "4th Floor", 
        room: "401-415",
        hours: "8:00 AM - 5:00 PM",
        phone: "(555) 123-4572"
    },
];

export default function DepartmentDirectory() {
    return (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-[#1B4332] flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-[#D4A84B]" />
                </div>
                <div>
                    <h2 className="text-2xl font-semibold text-[#1B4332]">Department Directory</h2>
                    <p className="text-gray-500">Find your way around the building</p>
                </div>
            </div>

            <div className="grid gap-4">
                {departments.map((dept, index) => (
                    <motion.div
                        key={dept.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.08 }}
                        whileHover={{ x: 4 }}
                        className="p-5 rounded-xl bg-gradient-to-r from-[#FEFAE0]/50 to-white 
                                   border border-[#D4A84B]/10 hover:border-[#D4A84B]/30 
                                   transition-all cursor-pointer group"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex-1">
                                <h3 className="font-semibold text-[#1B4332] group-hover:text-[#2D6A4F] transition-colors">
                                    {dept.name}
                                </h3>
                                <div className="flex items-center gap-6 mt-2 text-sm text-gray-500">
                                    <span className="flex items-center gap-1.5">
                                        <MapPin className="w-4 h-4" />
                                        {dept.floor} • Room {dept.room}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <Clock className="w-4 h-4" />
                                        {dept.hours}
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-[#1B4332] font-medium">
                                <Phone className="w-4 h-4" />
                                {dept.phone}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}