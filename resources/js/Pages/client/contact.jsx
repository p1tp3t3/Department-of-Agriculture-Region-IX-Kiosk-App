import { motion } from "framer-motion";
import {
    MapPin,
    Phone,
    Mail,
    Clock,
    Globe,
    Locate,
    LocateFixed
} from "lucide-react";
import OverviewLayout from "@/Layouts/overview-layout";
import QRCode from "@/Components/other/qr-code";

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

const Contact = (props) => {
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
                    className="w-full flex gap-5"
                >  
                    <motion.div
                        variants={item}
                        className="grid gap-6 w-full"
                    >
                        {props.contact_list.map((e, i) => 
                        <InfoCard
                            key={i}
                            icon={`/images/contact-icon/${e.icon}`}
                            title={e.label}
                            content={
                                <>
                                <p>{e.info}</p>
                                {e.link &&
                                <div className="grid gap-3 mt-3 w-full">
                                    <a href={e.link} className="text-blue-700 underline">{e.link}</a>
                                    <QRCode data={e.link} />
                                </div>}
                                </>
                            }
                        />)}
                    </motion.div>
                </motion.section>
            </div>
        </OverviewLayout>
    );
};

/* ================= INFO CARD ================= */

const InfoCard = ({ icon, title, content }) => {
    return (
        <div className="flex gap-4 p-6 rounded-xl border bg-white shadow-sm flex-shrink-0 w-full">
            <div className="text-green-700">
                {icon && (
                    <span className="w-8 h-8 flex items-center justify-center overflow-hidden">
                        <img src={icon} alt="" />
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
