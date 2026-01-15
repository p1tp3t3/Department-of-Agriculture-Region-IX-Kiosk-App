import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, Search, Lightbulb } from 'lucide-react';

const faqs = [
    {
        category: "Getting Started",
        questions: [
            {
                q: "How do I apply for a farm loan?",
                a: "Start by completing the Farm Loan Application form available at our Forms Library. You'll need proof of income, land ownership documents, and a business plan. Schedule an appointment with our Farm Loans Specialist to review your application."
            },
            {
                q: "What documents do I need to bring?",
                a: "Bring a valid government-issued ID, proof of farm ownership or lease, tax returns from the past 2 years, and any relevant business licenses or permits."
            },
        ]
    },
    {
        category: "Services",
        questions: [
            {
                q: "How long does crop insurance processing take?",
                a: "Standard crop insurance applications are typically processed within 5-7 business days. During peak season, it may take up to 10 business days."
            },
            {
                q: "Do you offer organic certification?",
                a: "Yes! We provide guidance and processing for USDA organic certification. The process typically takes 3-6 months and includes farm inspections."
            },
            {
                q: "Can I get soil testing done here?",
                a: "We offer free soil testing services. Bring your soil samples to the Soil Conservation office on the 3rd floor. Results are usually available within 2 weeks."
            },
        ]
    },
    {
        category: "Eligibility",
        questions: [
            {
                q: "Who qualifies for agricultural subsidies?",
                a: "Eligibility varies by program but generally requires active farming operations, minimum acreage requirements, and compliance with conservation practices. Use our Eligibility Calculator for specific programs."
            },
            {
                q: "Is there assistance for beginning farmers?",
                a: "Yes! We have special programs for farmers with less than 10 years of experience, including reduced interest loans, mentorship programs, and educational workshops."
            },
        ]
    },
    {
        category: "Technical",
        questions: [
            {
                q: "How do I track my application status?",
                a: "After submitting an application, you'll receive an email with a tracking number. Use our online portal (scan the QR code) or call our main line to check status."
            },
            {
                q: "What if I need to update my application?",
                a: "Contact the department handling your application directly. You can also visit in person with updated documents. Some changes can be made online."
            },
        ]
    },
];

export default function FAQ() {
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedIndex, setExpandedIndex] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', ...faqs.map(f => f.category)];

    const filteredFAQs = faqs
        .filter(cat => selectedCategory === 'All' || cat.category === selectedCategory)
        .map(cat => ({
            ...cat,
            questions: cat.questions.filter(q =>
                q.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
                q.a.toLowerCase().includes(searchTerm.toLowerCase())
            )
        }))
        .filter(cat => cat.questions.length > 0);

    const toggleQuestion = (catIndex, qIndex) => {
        const key = `${catIndex}-${qIndex}`;
        setExpandedIndex(expandedIndex === key ? null : key);
    };

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#1B4332] flex items-center justify-center">
                    <HelpCircle className="w-5 h-5 text-[#D4A84B]" />
                </div>
                <div>
                    <h2 className="text-xl font-semibold text-[#1B4332]">Frequently Asked Questions</h2>
                    <p className="text-sm text-gray-500">Find answers to common questions</p>
                </div>
            </div>

            {/* Search & Filter */}
            <div className="flex gap-3 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search questions..."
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

            {/* FAQ List */}
            <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
                {filteredFAQs.map((category, catIndex) => (
                    <div key={category.category}>
                        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3 flex items-center gap-2">
                            <Lightbulb className="w-4 h-4" />
                            {category.category}
                        </h3>
                        <div className="space-y-2">
                            {category.questions.map((faq, qIndex) => {
                                const isExpanded = expandedIndex === `${catIndex}-${qIndex}`;
                                return (
                                    <motion.div
                                        key={qIndex}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="border border-gray-100 rounded-xl overflow-hidden hover:border-[#D4A84B] transition-colors"
                                    >
                                        <button
                                            onClick={() => toggleQuestion(catIndex, qIndex)}
                                            className="w-full px-5 py-4 text-left flex items-center justify-between 
                                                     hover:bg-gray-50 transition-colors"
                                        >
                                            <span className="font-medium text-[#1B4332] pr-4">{faq.q}</span>
                                            <motion.div
                                                animate={{ rotate: isExpanded ? 180 : 0 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                                            </motion.div>
                                        </button>
                                        
                                        <AnimatePresence>
                                            {isExpanded && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed bg-gray-50">
                                                        {faq.a}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {filteredFAQs.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                    No questions found. Try a different search term.
                </div>
            )}

            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-[#FEFAE0] to-[#FFF7D6] border border-[#D4A84B]/20">
                <p className="text-sm text-[#1B4332]">
                    <strong>Still have questions?</strong> Visit our Information Desk on the 1st Floor or call (555) 123-4500.
                </p>
            </div>
        </div>
    );
}