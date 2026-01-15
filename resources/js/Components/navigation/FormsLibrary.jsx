import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Printer, Mail, Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const forms = [
    {
        id: 1,
        title: "Farm Loan Application",
        category: "Loans",
        description: "Apply for agricultural business loans and financing",
        pages: 8,
        popular: true
    },
    {
        id: 2,
        title: "Crop Insurance Enrollment",
        category: "Insurance",
        description: "Enroll in federal crop insurance programs",
        pages: 6,
        popular: true
    },
    {
        id: 3,
        title: "Organic Certification Request",
        category: "Certification",
        description: "Begin the organic certification process",
        pages: 12,
        popular: false
    },
    {
        id: 4,
        title: "Conservation Plan",
        category: "Conservation",
        description: "Soil and water conservation planning form",
        pages: 4,
        popular: false
    },
    {
        id: 5,
        title: "Equipment Subsidy Application",
        category: "Subsidies",
        description: "Apply for agricultural equipment subsidies",
        pages: 5,
        popular: true
    },
    {
        id: 6,
        title: "Pesticide Use Permit",
        category: "Permits",
        description: "Apply for commercial pesticide application permit",
        pages: 3,
        popular: false
    },
    {
        id: 7,
        title: "Disaster Assistance Claim",
        category: "Emergency",
        description: "File for disaster relief and emergency assistance",
        pages: 7,
        popular: false
    },
    {
        id: 8,
        title: "Annual Farm Report",
        category: "Reporting",
        description: "Submit annual agricultural production report",
        pages: 10,
        popular: false
    },
];

export default function FormsLibrary() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', ...new Set(forms.map(f => f.category))];

    const filteredForms = forms.filter(form => {
        const matchesSearch = form.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             form.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || form.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#1B4332] flex items-center justify-center">
                    <FileText className="w-5 h-5 text-[#D4A84B]" />
                </div>
                <div>
                    <h2 className="text-xl font-semibold text-[#1B4332]">Forms & Documents</h2>
                    <p className="text-sm text-gray-500">Download or email forms to yourself</p>
                </div>
            </div>

            {/* Search and Filter */}
            <div className="flex gap-3 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                        type="text"
                        placeholder="Search forms..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                    />
                </div>
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A84B]/30"
                >
                    {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            {/* Popular Forms */}
            {selectedCategory === 'All' && searchTerm === '' && (
                <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Most Popular</h3>
                    <div className="grid gap-3">
                        {forms.filter(f => f.popular).map((form, index) => (
                            <motion.div
                                key={form.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center justify-between p-4 rounded-xl bg-[#FEFAE0] border border-[#D4A84B]/20"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-[#D4A84B]/20 flex items-center justify-center">
                                        <FileText className="w-5 h-5 text-[#1B4332]" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-[#1B4332] text-sm">{form.title}</h4>
                                        <p className="text-xs text-gray-500">{form.pages} pages • {form.category}</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Button size="sm" variant="outline" className="h-8">
                                        <Download className="w-3 h-3" />
                                    </Button>
                                    <Button size="sm" variant="outline" className="h-8">
                                        <Mail className="w-3 h-3" />
                                    </Button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            )}

            {/* All Forms */}
            <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">
                    {selectedCategory === 'All' ? 'All Forms' : selectedCategory}
                </h3>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                    {filteredForms.map((form, index) => (
                        <motion.div
                            key={form.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="group flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                            <div className="flex-1">
                                <h4 className="font-medium text-[#1B4332] text-sm group-hover:text-[#2D6A4F]">
                                    {form.title}
                                </h4>
                                <p className="text-xs text-gray-500 mt-0.5">{form.description}</p>
                            </div>
                            <div className="flex items-center gap-2 ml-4">
                                <span className="text-xs text-gray-400">{form.pages} pg</span>
                                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100">
                                    <Download className="w-3.5 h-3.5" />
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}