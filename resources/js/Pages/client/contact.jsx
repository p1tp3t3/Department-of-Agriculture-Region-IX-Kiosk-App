import { motion } from "framer-motion";
import {
    MapPin,
    Phone,
    Mail,
    Clock,
    Globe,
    Locate,
    LocateFixed,
    Facebook,
    MessageSquare,
    Building2
} from "lucide-react";
import OverviewLayout from "@/Layouts/overview-layout";
import Map from "@/Components/other/map";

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
                        {/* Contact Cards */}
                        <div className="grid lg:grid-cols-2 gap-6">
                        {/* Regional Office */}
                            {contactData.map((e, i) =>
                            <ContactCard
                                key={i}
                                title={e.title}
                                location={e.location}
                                address={e.address}
                                telefax={e.telefax}
                                email={e.email}
                            />)}
                        </div>
                        {/* Extra Contact Options */}
                        <div className="grid gap-6">
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 grid gap-3">
                                <div className="flex items-center gap-3">
                                    <MessageSquare className="w-5 h-5 text-green-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">
                                        Contact Form
                                    </h3>
                                </div>
                                <p className="text-sm text-gray-600">
                                You can also use the contact form below to send your inquiries,
                                requests, or concerns directly to our office.
                                </p>
                            </div>

                            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 grid gap-3">
                            <div className="flex items-center gap-3">
                                <Facebook className="w-5 h-5 text-blue-600" />
                                <h3 className="text-lg font-semibold text-gray-800">
                                    Facebook Page
                                </h3>
                                </div>
                                <a
                                href="https://www.facebook.com/DAZamPen"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline text-sm break-all"
                                >
                                https://www.facebook.com/DAZamPen
                                </a>
                            </div>
                        </div>
                        <Map label='Map Location' />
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

const contactData = [
    {
        title: 'DA Region Field Office IX',
        location: 'Pagadian City',
        address: 'Lenieza, Pagadian City',
        telefax: '(62) 947-5795',
        email: 'rfo9@mail.da.gov.ph'
    },
    {
        title: 'DA Regional Satellite Office',
        location: 'Zamboanga City',
        address: 'General Vicente Alvarez Street, Zamboanga City',
        telefax: '(062) 991-3188 / 991-2594',
        email: 'rfo9@mail.da.gov.ph'
    }
]

const ContactCard = ({
    title,
    location,
    address,
    telefax,
    email
}) => {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 grid gap-5">
            <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-green-100 text-green-700 flex items-center justify-center">
                    <Building2 className="w-6 h-6" />
                </div>
                <div>
                    <h2 className="text-xl font-semibold text-gray-800">
                        {title}
                    </h2>
                    <p className="text-sm text-gray-500">{location}</p>
                </div>
            </div>
            <div className="grid gap-4 text-sm">
                <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                        <p className="font-medium text-gray-800">Address</p>
                        <p className="text-gray-600">{address}</p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                    <p className="font-medium text-gray-800">Telefax</p>
                    <p className="text-gray-600">{telefax}</p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                        <p className="font-medium text-gray-800">Email</p>
                        <a
                            href="mailto:rfo9@mail.da.gov.ph"
                            className="text-blue-600 hover:underline"
                        >
                            {email}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact;
