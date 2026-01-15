import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Accessibility, Type, Contrast, Volume2, Eye } from 'lucide-react';

export default function AccessibilityPanel() {
    const [textSize, setTextSize] = useState('normal');
    const [highContrast, setHighContrast] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const applyTextSize = (size) => {
        setTextSize(size);
        const root = document.documentElement;
        switch(size) {
            case 'small':
                root.style.fontSize = '14px';
                break;
            case 'large':
                root.style.fontSize = '18px';
                break;
            case 'xlarge':
                root.style.fontSize = '22px';
                break;
            default:
                root.style.fontSize = '16px';
        }
    };

    const toggleContrast = () => {
        setHighContrast(!highContrast);
        document.body.classList.toggle('high-contrast');
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl 
                         hover:bg-blue-700 transition-colors shadow-sm"
                aria-label="Accessibility Options"
            >
                <Accessibility className="w-5 h-5" />
                <span className="font-medium">Accessibility</span>
            </button>

            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full mt-2 right-0 bg-white rounded-xl border border-gray-200 
                             shadow-xl overflow-hidden z-50 w-80"
                >
                    <div className="p-4 bg-blue-600 text-white">
                        <h3 className="font-semibold">Accessibility Options</h3>
                        <p className="text-sm text-blue-100">Customize your viewing experience</p>
                    </div>

                    <div className="p-4 space-y-4">
                        {/* Text Size */}
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <Type className="w-5 h-5 text-gray-600" />
                                <label className="font-medium text-gray-700">Text Size</label>
                            </div>
                            <div className="grid grid-cols-4 gap-2">
                                {['small', 'normal', 'large', 'xlarge'].map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => applyTextSize(size)}
                                        className={`py-2 px-3 rounded-lg border-2 text-sm font-medium transition-all
                                            ${textSize === size 
                                                ? 'border-blue-600 bg-blue-50 text-blue-700' 
                                                : 'border-gray-200 text-gray-600 hover:border-gray-300'
                                            }`}
                                    >
                                        {size === 'small' && 'A'}
                                        {size === 'normal' && 'A'}
                                        {size === 'large' && 'A'}
                                        {size === 'xlarge' && 'A'}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* High Contrast */}
                        <div>
                            <button
                                onClick={toggleContrast}
                                className={`w-full flex items-center justify-between p-3 rounded-lg border-2 transition-all
                                    ${highContrast 
                                        ? 'border-blue-600 bg-blue-50' 
                                        : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <Contrast className="w-5 h-5 text-gray-600" />
                                    <span className="font-medium text-gray-700">High Contrast</span>
                                </div>
                                <div className={`w-12 h-6 rounded-full transition-colors ${
                                    highContrast ? 'bg-blue-600' : 'bg-gray-300'
                                }`}>
                                    <div className={`w-5 h-5 bg-white rounded-full transition-transform mt-0.5 ${
                                        highContrast ? 'translate-x-6' : 'translate-x-0.5'
                                    }`} />
                                </div>
                            </button>
                        </div>

                        {/* Screen Reader Info */}
                        <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex items-start gap-3">
                                <Eye className="w-5 h-5 text-gray-600 mt-0.5" />
                                <div>
                                    <p className="text-sm font-medium text-gray-700 mb-1">
                                        Screen Reader Support
                                    </p>
                                    <p className="text-xs text-gray-600">
                                        This kiosk is compatible with screen readers and keyboard navigation.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Audio Assistance */}
                        <button className="w-full flex items-center justify-between p-3 rounded-lg 
                                         bg-green-50 border-2 border-green-200 hover:border-green-300 transition-all">
                            <div className="flex items-center gap-3">
                                <Volume2 className="w-5 h-5 text-green-700" />
                                <span className="font-medium text-green-700">Audio Assistance</span>
                            </div>
                            <span className="text-xs text-green-600">Available</span>
                        </button>
                    </div>
                </motion.div>
            )}
        </div>
    );
}