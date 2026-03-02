import { motion } from "framer-motion"
import { Pen, Trash2 } from "lucide-react"

/* ================= SAMPLE DATA ================= */
const mockContacts = [
    {
        id: 1,
        label: "Office Phone",
        value: "(062) 991-1234",
        icon: "/icons/phone.png",
        link: "tel:0629911234",
    },
    {
        id: 2,
        label: "Email Address",
        value: "region9@da.gov.ph",
        icon: "/icons/email.png",
        link: "mailto:region9@da.gov.ph",
    },
    {
        id: 3,
        label: "Office Address",
        value: "Gov. Camins Ave., Zamboanga City",
        icon: "/icons/location.png",
        link: "https://maps.google.com",
    },
    {
        id: 4,
        label: "Official Website",
        value: "www.da.gov.ph",
        icon: "/icons/website.png",
        link: "https://www.da.gov.ph",
    },
    {
        id: 5,
        label: "Facebook Page",
        value: "DA Region IX",
        icon: "/icons/facebook.png",
        link: "https://facebook.com/DARegion9",
    },
]

const ContactList = ({ list = mockContacts }) => {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white border border-slate-200 rounded-xl shadow-sm divide-y"
        >
            {list.map((item, index) => (
                <Row key={item.id} data={item} index={index} />
            ))}
        </motion.section>
    )
}

/* ================= ROW ================= */
const Row = ({ data, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            className="flex gap-5 p-5 transition"
        >
            {/* Icon Image */}
            <div className="w-14 h-14 flex items-center justify-center overflow-hidden">
                <img
                    src={`/images/contact-icon/${data.icon}`}
                    alt={data.label}
                    className="object-cover"
                />
            </div>

            {/* Content */}
            <div className="flex-1">
                <div>
                    <p className="text-md font-semibold text-slate-800">
                        {data.label}
                    </p>
                    <p className="text-sm font-semibold text-slate-500">
                        {data.info}
                    </p>
                </div>

                {data.link && (
                    <div className="mt-2">
                        <a
                            href={data.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-md font-semibold text-slate-600 hover:text-green-700 underline-offset-2 underline"
                        >
                            {data.link}
                        </a>
                    </div>
                )}
            </div>
            <div className="self-center">
                <div className="flex gap-2">
                    <button
                        className="p-2 border rounded-lg hover:bg-blue-50 text-blue-600"
                    >
                        <Pen className="w-4 h-4" />
                    </button>
                    <button
                        className="p-2 border rounded-lg hover:bg-red-50 text-red-600"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </motion.div>
    )
}

export default ContactList
