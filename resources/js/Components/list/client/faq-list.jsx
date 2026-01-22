import QRCode from "@/Components/other/qr-code";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";



const FAQList = ({ list = data }) => {
    return (
        <div className="space-y-3">
            {list.map((item, index) => (
                <Row key={index} data={item} i={index + 1} />
            ))}
        </div>
    )
}

const Row = ({ data, i }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
        {/* Question Row */}
        <div
            onClick={() => setOpen(!open)}
            className="
            grid items-center
            px-5 py-3
            cursor-pointer
            hover:bg-gray-50
            transition
            "
        >
            <div className="flex gap-3">
                <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                        open ? "rotate-180 text-green-600" : "text-gray-400"
                    }`}
                />
                <div>
                    <span className="font-medium text-gray-800">
                        {i}. {data.question}
                    </span>
                    <div className="text-xs text-gray-500 mt-1">
                        Since {data.created_at}
                    </div>
                </div>
            </div>


            {/* Answer + QR Codes */}
            <AnimatePresence initial={false}>
                {open && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                >
                    <div className="px-5 py-4 space-y-4">
                    {/* Answer */}
                    <p className="text-sm text-gray-600 leading-relaxed">
                        {data.answer}
                    </p>

                    {/* QR Codes (Optional) */}
                    {data.url?.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                        {data.url.map((u, idx) => (
                            <div
                                key={idx}
                                className="
                                    flex flex-col items-center
                                    p-3 rounded-lg
                                    border border-gray-200
                                    bg-gray-50
                                "
                            >
                                <QRCode data={u.url} />
                                <span className="mt-2 text-xs text-gray-600 text-center text-[1.1em]">
                                    {u.name}
                                </span>
                            </div>
                        ))}
                        </div>
                    )}
                    </div>
                </motion.div>
                )}
            </AnimatePresence>
        </div>
    </div>
  );
};


const data = [
    { question: "How to book a facility?",
      answer: "To book a facility, you can visit our website or contact our customer service.",
      created_at: "2023-01-15",},
    { question: "What are the operating hours?",
      answer: "Our operating hours are from 8:00 AM to 10:00 PM, Monday to Sunday.",
      created_at: "2023-02-20",},
    { question: "Is there a cancellation policy?",
      answer: "Yes, we have a cancellation policy. Please refer to our website for more details.",
      created_at: "2023-03-10",},   
]

export default FAQList