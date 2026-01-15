import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Check } from 'lucide-react';

const languages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'es', name: 'Spanish', nativeName: 'Español' },
    { code: 'zh', name: 'Chinese', nativeName: '中文' },
    { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt' },
    { code: 'ko', name: 'Korean', nativeName: '한국어' },
    { code: 'tl', name: 'Tagalog', nativeName: 'Tagalog' },
];

export default function LanguageSelector() {
    const [selectedLang, setSelectedLang] = useState('en');
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-gray-200 
                         hover:border-[#D4A84B] transition-colors shadow-sm"
            >
                <Globe className="w-5 h-5 text-[#1B4332]" />
                <span className="font-medium text-[#1B4332]">
                    {languages.find(l => l.code === selectedLang)?.nativeName}
                </span>
            </button>

            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full mt-2 right-0 bg-white rounded-xl border border-gray-200 shadow-xl 
                             overflow-hidden z-50 min-w-[200px]"
                >
                    {languages.map((lang) => (
                        <button
                            key={lang.code}
                            onClick={() => {
                                setSelectedLang(lang.code);
                                setIsOpen(false);
                            }}
                            className={`w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 
                                      transition-colors ${selectedLang === lang.code ? 'bg-[#FEFAE0]' : ''}`}
                        >
                            <div>
                                <p className="font-medium text-[#1B4332] text-left">{lang.nativeName}</p>
                                <p className="text-xs text-gray-500 text-left">{lang.name}</p>
                            </div>
                            {selectedLang === lang.code && (
                                <Check className="w-5 h-5 text-[#D4A84B]" />
                            )}
                        </button>
                    ))}
                </motion.div>
            )}
        </div>
    );
}