import OverviewLayout from "@/Layouts/overview-layout";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, Megaphone } from "lucide-react";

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
    const latestEvent = event_list.find(e => e.latest);
    const ongoingEvents = event_list.filter(e => !e.latest);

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

                {/* ================= ONGOING EVENTS ================= */}
                <section>
                    <h2 className="text-2xl font-semibold mb-6">
                        Upcoming Events
                    </h2>

                    <div className="divide-y border rounded-lg bg-white">
                        {ongoingEvents.map((event, i) => (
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
                                            Ends at {event.date_start}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4" />
                                            {event.time_start}
                                        </div>
                                    </div>
                                </div>
                                <p className="mt-6 max-w-4xl leading-relaxed">
                                    {event.content}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </section>
            </div>
        </OverviewLayout>
    );
};

export default Event;
