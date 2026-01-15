import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Mail, Phone, Calendar, Search } from 'lucide-react';

const staff = [
    {
        name: "Dr. Sarah Johnson",
        title: "Director of Agriculture",
        department: "Executive",
        email: "s.johnson@agriculture.gov",
        phone: "(555) 123-4501",
        office: "401",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
    },
    {
        name: "Michael Chen",
        title: "Farm Loans Specialist",
        department: "Financial Services",
        email: "m.chen@agriculture.gov",
        phone: "(555) 123-4502",
        office: "201",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
    },
    {
        name: "Emily Rodriguez",
        title: "Crop Insurance Agent",
        department: "Insurance",
        email: "e.rodriguez@agriculture.gov",
        phone: "(555) 123-4503",
        office: "215",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80"
    },
    {
        name: "James Wilson",
        title: "Soil Conservation Expert",
        department: "Conservation",
        email: "j.wilson@agriculture.gov",
        phone: "(555) 123-4504",
        office: "301",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80"
    },
    {
        name: "Dr. Lisa Park",
        title: "Agricultural Research Lead",
        department: "Research",
        email: "l.park@agriculture.gov",
        phone: "(555) 123-4505",
        office: "320",
        avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&q=80"
    },
    {
        name: "Robert Martinez",
        title: "Permits Coordinator",
        department: "Licensing",
        email: "r.martinez@agriculture.gov",
        phone: "(555) 123-4506",
        office: "101",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80"
    },
];

export default function StaffDirectory() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStaff, setSelectedStaff] = useState(null);

    const filteredStaff = staff.filter(person =>
        person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.department.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#1B4332] flex items-center justify-center">
                    <Users className="w-5 h-5 text-[#D4A84B]" />
                </div>
                <div>
                    <h2 className="text-xl font-semibold text-[#1B4332]">Staff Directory</h2>
                    <p className="text-sm text-gray-500">Meet our team members</p>
                </div>
            </div>

            {/* Search */}
            <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search staff by name, title, or department..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                />
            </div>

            {/* Staff Grid */}
            <div className="grid md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-2">
                {filteredStaff.map((person, index) => (
                    <motion.div
                        key={person.email}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => setSelectedStaff(person)}
                        className="p-4 rounded-xl border border-gray-100 hover:border-[#D4A84B] hover:shadow-md 
                                   transition-all cursor-pointer group"
                    >
                        <div className="flex items-start gap-4">
                            <img
                                src={person.avatar}
                                alt={person.name}
                                className="w-16 h-16 rounded-full object-cover border-2 border-gray-100 
                                         group-hover:border-[#D4A84B] transition-colors"
                            />
                            <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-[#1B4332] group-hover:text-[#2D6A4F] transition-colors">
                                    {person.name}
                                </h3>
                                <p className="text-sm text-gray-600 mb-2">{person.title}</p>
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                        <span className="px-2 py-0.5 bg-gray-100 rounded-full">
                                            {person.department}
                                        </span>
                                        <span>Office {person.office}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-3 text-xs">
                            <a 
                                href={`mailto:${person.email}`}
                                className="flex items-center gap-1 text-blue-600 hover:text-blue-700"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <Mail className="w-3 h-3" />
                                Email
                            </a>
                            <a 
                                href={`tel:${person.phone}`}
                                className="flex items-center gap-1 text-green-600 hover:text-green-700"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <Phone className="w-3 h-3" />
                                Call
                            </a>
                            <button 
                                className="flex items-center gap-1 text-purple-600 hover:text-purple-700"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <Calendar className="w-3 h-3" />
                                Book
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {filteredStaff.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                    No staff members found matching your search.
                </div>
            )}
        </div>
    );
}