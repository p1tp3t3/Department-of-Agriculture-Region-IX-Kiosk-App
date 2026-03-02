import { Megaphone, Calendar } from "lucide-react";

const AnnouncementList = ({ list = mockAnnouncements }) => {
    if (!list.length) return null;

    const [latest, ...rest] = list;

    return (
        <section className="space-y-6">
            {/* ================= LATEST ANNOUNCEMENT ================= */}
            <div className="border border-green-200 rounded-xl bg-green-600 p-6 text-white">
                <div className="flex items-start gap-4">
                    <div className=" mt-1">
                        <Megaphone className="w-7 h-7" />
                    </div>

                    <div className="flex-1">
                        <p className="text-xs uppercase tracking-wide mb-1">
                            Latest Announcement
                        </p>

                        <h2 className="font-bold text-[2rem] leading-tight">
                            {latest.title}
                        </h2>

                        <p className="text-lg mt-3">
                            {latest.description}
                        </p>

                        <div className="flex items-center gap-2 mt-4 text-sm ">
                            <Calendar className="w-4 h-4" />
                            {latest.created_at}
                        </div>
                    </div>
                </div>
            </div>

            {/* ================= OTHER ANNOUNCEMENTS ================= */}
            <div className="divide-y border rounded-lg overflow-hidden bg-white">
                {rest.map((item, i) => (
                    <Row key={i} data={item} />
                ))}
            </div>
        </section>
    );
};

/* ================= ROW ================= */

const Row = ({ data }) => {
    return (
        <div className="p-4 transition flex gap-4">
            {/* Icon */}
            <div className="mt-1 text-green-700">
                <Megaphone className="w-5 h-5" />
            </div>

            {/* Content */}
            <div className="flex-1">
                <h3 className="font-semibold text-gray-800 text-lg">
                    {data.title}
                </h3>

                <p className="text-gray-600 mt-1 line-clamp-2">
                    {data.description}
                </p>

                <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                    <Calendar className="w-3 h-3" />
                    {data.created_at}
                </div>
            </div>
        </div>
    );
};

/* ================= SAMPLE DATA ================= */

const mockAnnouncements = [
    {
        title: "Office Closure Advisory",
        description:
            "The Department of Agriculture Region IX offices will be closed on April 9 in observance of Araw ng Kagitingan.",
        date: "April 5, 2025",
    },
    {
        title: "Scheduled Power Interruption",
        description:
            "There will be a temporary power interruption affecting select offices on April 12 from 1:00 PM to 4:00 PM.",
        date: "April 3, 2025",
    },
    {
        title: "System Maintenance Notice",
        description:
            "Online services may be unavailable due to scheduled system maintenance on April 15.",
        date: "April 2, 2025",
    },
    {
        title: "Public Consultation Meeting",
        description:
            "Stakeholders are invited to attend the agricultural planning consultation on April 20.",
        date: "March 30, 2025",
    },
    {
        title: "Holiday Work Suspension",
        description:
            "Work in government offices is suspended on April 10 pursuant to the national holiday declaration.",
        date: "March 28, 2025",
    },
];

export default AnnouncementList;
