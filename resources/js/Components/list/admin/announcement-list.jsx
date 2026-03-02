import { Megaphone, Pencil, Trash2 } from "lucide-react"

const mockAnnouncements = [
    {
        id: 1,
        title: "Office Closure Advisory",
        description: "The office will be closed on April 9 in observance of Araw ng Kagitingan.",
    },
    {
        id: 2,
        title: "System Maintenance",
        description: "Online services may be unavailable on April 15 from 10:00 PM to 12:00 AM.",
    },
    {
        id: 3,
        title: "Public Consultation",
        description: "Stakeholders are invited to attend the consultation meeting on April 20.",
    },
    {
        id: 4,
        title: "Holiday Work Suspension",
        description: "Work in government offices is suspended on April 10.",
    },
    {
        id: 5,
        title: "Security Advisory",
        description: "Please wear proper identification when entering the premises.",
    },
]

/* ================= LIST ================= */
const AnnouncementList = ({ list = mockAnnouncements }) => {
    return (
        <section className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
            <div className="divide-y">
                {list.map((item) => (
                    <Row key={item.id} data={item} />
                ))}
            </div>
        </section>
    )
}

const Row = ({ data }) => {
    return (
        <div className="flex items-center justify-between gap-6 px-6 py-4">
            <div className="grid gap-2">
                <div>
                    <h3 className="font-semibold text-slate-800 text-lg flex gap-2 items-center">
                        <Megaphone /> <span>{data.title}</span>
                    </h3>
                    <p className="text-slate-600 text-[0.8em] line-clamp-2">
                        {data.created_at}
                    </p>
                </div>
                <div>
                    <p className="text-slate-600 mt-1 text-[0.9em] line-clamp-2">
                        {data.description}
                    </p>
                </div>
            </div>
            <div className="flex gap-2">
                <button
                    className="p-2 rounded-md border border-slate-300 hover:bg-blue-50 hover:border-blue-400 transition"
                    title="Edit"
                >
                    <Pencil className="w-4 h-4 text-blue-600" />
                </button>
                <button
                    className="p-2 rounded-md border border-slate-300 hover:bg-red-50 hover:border-red-400 transition"
                    title="Delete"
                >
                    <Trash2 className="w-4 h-4 text-red-600" />
                </button>
            </div>
        </div>
    )
}

export default AnnouncementList
