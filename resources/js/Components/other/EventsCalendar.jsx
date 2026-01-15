import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Users, ChevronLeft, ChevronRight } from 'lucide-react';

const events = [
    {
        id: 1,
        title: "Organic Farming Workshop",
        date: "Jan 25, 2024",
        time: "9:00 AM - 12:00 PM",
        location: "Conference Room A",
        attendees: 45,
        category: "Education",
        color: "bg-green-100 text-green-700 border-green-200"
    },
    {
        id: 2,
        title: "Crop Insurance Info Session",
        date: "Jan 28, 2024",
        time: "2:00 PM - 4:00 PM",
        location: "Main Auditorium",
        attendees: 120,
        category: "Insurance",
        color: "bg-blue-100 text-blue-700 border-blue-200"
    },
    {
        id: 3,
        title: "Farm Equipment Expo",
        date: "Feb 2, 2024",
        time: "10:00 AM - 5:00 PM",
        location: "Exhibition Hall",
        attendees: 200,
        category: "Equipment",
        color: "bg-purple-100 text-purple-700 border-purple-200"
    },
    {
        id: 4,
        title: "Soil Health Seminar",
        date: "Feb 8, 2024",
        time: "1:00 PM - 3:00 PM",
        location: "Room 320",
        attendees: 60,
        category: "Conservation",
        color: "bg-amber-100 text-amber-700 border-amber-200"
    },
    {
        id: 5,
        title: "Beginning Farmers Meet & Greet",
        date: "Feb 15, 2024",
        time: "5:00 PM - 7:00 PM",
        location: "Community Room",
        attendees: 35,
        category: "Networking",
        color: "bg-pink-100 text-pink-700 border-pink-200"
    },
];

export default function EventsCalendar() {
    const [selectedFilter, setSelectedFilter] = useState('All');
    
    const categories = ['All', ...new Set(events.map(e => e.category))];
    
    const filteredEvents = selectedFilter === 'All' 
        ? events 
        : events.filter(e => e.category === selectedFilter);

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#1B4332] flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-[#D4A84B]" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-[#1B4332]">Upcoming Events</h2>
                        <p className="text-sm text-gray-500">Workshops, seminars, and expos</p>
                    </div>
                </div>
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedFilter(cat)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all
                            ${selectedFilter === cat 
                                ? 'bg-[#1B4332] text-white' 
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Events List */}
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                {filteredEvents.map((event, index) => (
                    <motion.div
                        key={event.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 rounded-xl border-2 border-gray-100 hover:border-[#D4A84B] 
                                   hover:shadow-md transition-all cursor-pointer group"
                    >
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                                <h3 className="font-semibold text-[#1B4332] group-hover:text-[#2D6A4F] transition-colors mb-1">
                                    {event.title}
                                </h3>
                                <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full border ${event.color}`}>
                                    {event.category}
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-gray-400" />
                                <span>{event.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-gray-400" />
                                <span>{event.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <span>{event.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-gray-400" />
                                <span>{event.attendees} attending</span>
                            </div>
                        </div>

                        <button className="mt-3 w-full py-2 bg-gray-50 group-hover:bg-[#1B4332] 
                                         text-gray-600 group-hover:text-white rounded-lg text-sm font-medium 
                                         transition-all">
                            Register for Event
                        </button>
                    </motion.div>
                ))}
            </div>

            {filteredEvents.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                    No events found in this category.
                </div>
            )}
        </div>
    );
}