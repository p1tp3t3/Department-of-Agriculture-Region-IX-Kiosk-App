import OverviewLayout from "@/Layouts/overview-layout";
import { motion } from "framer-motion";
import { Calendar, Clock, Megaphone, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

/* ---------------- SAMPLE DATA ---------------- */
const events = [
    {
        id: 1,
        title: "Regional Agriculture Summit 2025",
        date: "April 22, 2025",
        time: "9:00 AM – 4:00 PM",
        location: "DA Regional Office IX",
        description:
            "A regional summit bringing together stakeholders to discuss sustainable agriculture programs, food security initiatives, and policy directions.",
        latest: true,
    },
    {
        id: 2,
        title: "Farmers Training Workshop",
        date: "April 24, 2025",
        time: "8:30 AM – 12:00 NN",
        location: "Training Hall A",
    },
    {
        id: 3,
        title: "Seed Distribution Program",
        date: "April 26, 2025",
        time: "9:00 AM",
        location: "Provincial Grounds",
    },
    {
        id: 4,
        title: "Agri-Business Forum",
        date: "April 28, 2025",
        time: "1:00 PM – 5:00 PM",
        location: "Conference Room B",
    },
];

/* ---------------- PAGE ---------------- */
const Event = ({ event_list = events }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const latestEvent = event_list.find((e) => e.latest);
    const ongoingEvents = event_list.filter((e) => !e.latest);

    const totalPages = Math.ceil(ongoingEvents.length / itemsPerPage);

    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages);
        }
        if (ongoingEvents.length === 0) {
            setCurrentPage(1);
        }
    }, [currentPage, totalPages, ongoingEvents.length]);

    const paginatedEvents = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        return ongoingEvents.slice(start, end);
    }, [ongoingEvents, currentPage]);

    const goToPage = (page) => {
        if (page < 1 || page > totalPages) return;
        setCurrentPage(page);
    };

    return (
        <OverviewLayout>
            <div className="space-y-12">
                {/* ================= LATEST EVENT ================= */}
                {latestEvent && (
                    <motion.section
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="bg-green-600 p-8 rounded-md text-white"
                    >
                        <span className="text-sm font-semibold uppercase tracking-wide flex items-center gap-3">
                            <Megaphone /> Latest Event
                        </span>

                        <h1 className="text-3xl md:text-4xl font-bold mt-2">
                            {latestEvent.title}
                        </h1>

                        <div className="grid gap-2 mt-4">
                            <div className="flex flex-wrap gap-6 text-sm items-center">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    Starts at {latestEvent.date_start}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4" />
                                    {latestEvent.time_start}
                                </div>
                            </div>
                            <hr />
                            <div className="flex flex-wrap gap-6 text-sm items-center">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    Ends at {latestEvent.date_end}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4" />
                                    {latestEvent.time_end}
                                </div>
                            </div>
                        </div>

                        <p className="mt-6 max-w-4xl leading-relaxed">
                            {latestEvent.content}
                        </p>
                    </motion.section>
                )}

                {/* ================= UPCOMING EVENTS ================= */}
                <section>
                    <h2 className="text-2xl font-semibold mb-6">
                        Upcoming Events
                    </h2>

                    <div className="divide-y border rounded-lg bg-white">
                        {paginatedEvents.length > 0 ? (
                            paginatedEvents.map((event, i) => (
                                <motion.div
                                    key={event.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.3, delay: i * 0.05 }}
                                    className="p-6 transition"
                                >
                                    <h3 className="font-semibold text-lg text-gray-900">
                                        {event.title}
                                    </h3>

                                    <div className="grid gap-2 mt-4">
                                        <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                                            <div className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4" />
                                                Starts at {event.date_start}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-4 h-4" />
                                                {event.time_start}
                                            </div>
                                        </div>
                                        <hr />
                                        <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                                            <div className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4" />
                                                Ends at {event.date_end}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-4 h-4" />
                                                {event.time_end}
                                            </div>
                                        </div>
                                    </div>

                                    <p className="mt-6 max-w-4xl leading-relaxed">
                                        {event.content}
                                    </p>
                                </motion.div>
                            ))
                        ) : (
                            <div className="p-6 text-gray-500 text-center">
                                No upcoming events available
                            </div>
                        )}
                    </div>

                    {ongoingEvents.length > itemsPerPage && (
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4">
                            <p className="text-sm text-gray-500">
                                Showing{" "}
                                <span className="font-medium text-gray-700">
                                    {(currentPage - 1) * itemsPerPage + 1}
                                </span>{" "}
                                to{" "}
                                <span className="font-medium text-gray-700">
                                    {Math.min(currentPage * itemsPerPage, ongoingEvents.length)}
                                </span>{" "}
                                of{" "}
                                <span className="font-medium text-gray-700">
                                    {ongoingEvents.length}
                                </span>
                            </p>

                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    onClick={() => goToPage(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="p-2 rounded-md border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ChevronLeft size={16} />
                                </button>

                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                    <button
                                        key={page}
                                        onClick={() => goToPage(page)}
                                        className={`px-3 py-1.5 rounded-md text-sm border transition ${
                                            currentPage === page
                                                ? "bg-green-600 text-white border-green-600"
                                                : "border-gray-200 text-gray-700 hover:bg-gray-100"
                                        }`}
                                    >
                                        {page}
                                    </button>
                                ))}

                                <button
                                    onClick={() => goToPage(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="p-2 rounded-md border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    )}
                </section>
            </div>
        </OverviewLayout>
    );
};

export default Event;