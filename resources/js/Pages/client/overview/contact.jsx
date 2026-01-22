import { motion } from "framer-motion";
import {
    MapPin,
    Phone,
    Mail,
    Clock,
    Globe
} from "lucide-react";
import OverviewLayout from "@/Layouts/overview-layout";

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

const Contact = () => {
    return (
        <OverviewLayout>
            <div className="grid gap-5">
                <div>
                    <h1 className="text-[2em] font-semibold text-gray-800">
                        Contact Information
                    </h1>
                </div>
                <motion.section
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="w-full space-y-10"
                >                

                    {/* ================= INFO GRID ================= */}
                    <motion.div
                        variants={item}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                        <InfoCard
                            icon={<MapPin />}
                            title="Office Address"
                            content="Department of Agriculture – Region IX, Zamboanga City, Philippines"
                        />

                        <InfoCard
                            icon={<Phone />}
                            title="Contact Numbers"
                            content="(062) 991-1234 / 991-5678"
                        />

                        <InfoCard
                            icon={<Mail />}
                            title="Email Address"
                            content="region9@da.gov.ph"
                        />

                        <InfoCard
                            icon={<Clock />}
                            title="Office Hours"
                            content="Monday – Friday, 8:00 AM – 5:00 PM"
                        />
                        <InfoCard
                            icon={<Globe />}
                            title="Official Facebook Page"
                            content={
                                <a
                                    href="https://www.da.gov.ph"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-green-700"
                                >
                                    https://www.da.gov.ph
                                </a>
                            }
                        />
                        <InfoCard
                            icon={<Globe />}
                            title="Official Website"
                            content={
                                <a
                                    href="https://www.da.gov.ph"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-green-700"
                                >
                                    https://www.da.gov.ph
                                </a>
                            }
                        />
                    </motion.div>
                </motion.section>
            </div>
        </OverviewLayout>
    );
};

/* ================= INFO CARD ================= */

const InfoCard = ({ icon, title, content }) => {
    return (
        <div className="flex gap-4 p-6 rounded-xl border bg-white shadow-sm">
            <div className="text-green-700">
                {icon && (
                    <span className="w-8 h-8 flex items-center justify-center">
                        {icon}
                    </span>
                )}
            </div>

            <div>
                <h3 className="font-semibold text-gray-800 text-lg">
                    {title}
                </h3>
                <p className="text-gray-600 text-base mt-1">
                    {content}
                </p>
            </div>
        </div>
    );
};

export default Contact;
