import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Star, Send, ThumbsUp, CheckCircle2 } from 'lucide-react';


export default function FeedbackWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            setIsOpen(false);
            setSubmitted(false);
            setRating(0);
            setFeedback('');
        }, 2000);
    };

    return (
        <>
            {/* Floating Button */}
            {!isOpen && (
                <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-8 right-8 w-16 h-16 bg-[#1B4332] text-white rounded-full 
                             shadow-2xl flex items-center justify-center z-40 hover:bg-[#2D6A4F] transition-colors"
                >
                    <MessageSquare className="w-7 h-7" />
                </motion.button>
            )}

            {/* Feedback Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="fixed bottom-8 right-8 w-96 bg-white rounded-3xl shadow-2xl z-40 overflow-hidden border border-gray-200"
                    >
                        {!submitted ? (
                            <>
                                <div className="bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] p-5 text-white">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-lg font-semibold">How was your visit?</h3>
                                        <button 
                                            onClick={() => setIsOpen(false)}
                                            className="text-white/80 hover:text-white text-xl"
                                        >
                                            ×
                                        </button>
                                    </div>
                                    <p className="text-white/80 text-sm">
                                        Your feedback helps us improve our services
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="p-5 space-y-5">
                                    {/* Star Rating */}
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 mb-3 block">
                                            Rate your experience
                                        </label>
                                        <div className="flex gap-2 justify-center">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <motion.button
                                                    key={star}
                                                    type="button"
                                                    whileHover={{ scale: 1.2 }}
                                                    whileTap={{ scale: 0.9 }}
                                                    onClick={() => setRating(star)}
                                                    className="focus:outline-none"
                                                >
                                                    <Star
                                                        className={`w-10 h-10 ${
                                                            star <= rating
                                                                ? 'fill-[#D4A84B] text-[#D4A84B]'
                                                                : 'text-gray-300'
                                                        } transition-colors`}
                                                    />
                                                </motion.button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Feedback Text */}
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                                            Tell us more (optional)
                                        </label>
                                        <textarea
                                            value={feedback}
                                            onChange={(e) => setFeedback(e.target.value)}
                                            placeholder="What did you like? What could we improve?"
                                            rows={4}
                                            className="resize-none"
                                        />
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={rating === 0}
                                        className="w-full bg-[#1B4332] hover:bg-[#2D6A4F] text-white"
                                    >
                                        <Send className="w-4 h-4 mr-2" />
                                        Submit Feedback
                                    </button>
                                </form>
                            </>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="p-8 text-center"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", delay: 0.2 }}
                                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                                >
                                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                                </motion.div>
                                <h3 className="text-xl font-semibold text-[#1B4332] mb-2">
                                    Thank You!
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    Your feedback has been submitted successfully
                                </p>
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}