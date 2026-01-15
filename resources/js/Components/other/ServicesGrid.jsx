import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    FileText, Tractor, Sprout, Shield, Droplets, 
    TrendingUp, Building, HandHelping, Bug, Leaf,
    Search
} from 'lucide-react';
import ServiceCard from './ServiceCard';

const services = [
    {
        title: "Permits & Licensing",
        description: "Apply for agricultural permits, business licenses, and certifications for farming operations.",
        icon: FileText,
        category: "Licensing"
    },
    {
        title: "Farm Loans & Grants",
        description: "Access financial assistance programs, low-interest loans, and grant opportunities for farmers.",
        icon: TrendingUp,
        category: "Financial"
    },
    {
        title: "Crop Insurance",
        description: "Protect your crops with federal crop insurance programs and risk management tools.",
        icon: Shield,
        category: "Insurance"
    },
    {
        title: "Soil & Water Conservation",
        description: "Resources for sustainable land management, soil testing, and water conservation practices.",
        icon: Droplets,
        category: "Conservation"
    },
    {
        title: "Equipment Programs",
        description: "Assistance programs for agricultural equipment purchase, leasing, and maintenance.",
        icon: Tractor,
        category: "Equipment"
    },
    {
        title: "Organic Certification",
        description: "Guidance and processing for USDA organic certification and sustainable farming practices.",
        icon: Leaf,
        category: "Certification"
    },
    {
        title: "Pest Management",
        description: "Integrated pest management resources, pesticide regulations, and invasive species control.",
        icon: Bug,
        category: "Protection"
    },
    {
        title: "Rural Development",
        description: "Programs supporting rural communities, infrastructure, and agricultural businesses.",
        icon: Building,
        category: "Development"
    },
    {
        title: "Beginning Farmer Programs",
        description: "Special resources and assistance for new and beginning farmers entering agriculture.",
        icon: Sprout,
        category: "Education"
    },
    {
        title: "Disaster Assistance",
        description: "Emergency support for farms affected by natural disasters, weather events, and crises.",
        icon: HandHelping,
        category: "Emergency"
    },
];

export default function ServicesGrid() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', ...new Set(services.map(s => s.category))];

    const filteredServices = services.filter(service => {
        const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             service.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="bg-[#FEFAE0]/30 rounded-3xl p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-semibold text-[#1B4332] mb-2">Our Services</h2>
                    <p className="text-gray-500">Select a service to learn more</p>
                </div>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search services..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white border border-gray-200 
                                 focus:outline-none focus:ring-2 focus:ring-[#D4A84B]/30 focus:border-[#D4A84B]
                                 text-[#1B4332] placeholder:text-gray-400"
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all
                                ${selectedCategory === cat 
                                    ? 'bg-[#1B4332] text-white' 
                                    : 'bg-white text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Services Grid */}
            <div className="grid md:grid-cols-2 gap-4">
                {filteredServices.map((service, index) => (
                    <ServiceCard
                        key={service.title}
                        service={service}
                        index={index}
                        onClick={() => console.log('Selected:', service.title)}
                    />
                ))}
            </div>

            {filteredServices.length === 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12"
                >
                    <p className="text-gray-500">No services found matching your search.</p>
                </motion.div>
            )}
        </div>
    );
}