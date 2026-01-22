import { Calendar } from "lucide-react";

/* ================= MOCK DATA (10 ITEMS) ================= */
const newsData = [
    {
        title: "DA Region IX Launches New Agricultural Assistance Program",
        image: "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8",
        published_at: "March 18, 2025",
    },
    {
        title: "Farmers Receive Modern Equipment to Boost Rice Production",
        image: "https://images.unsplash.com/photo-1606041011872-596597976b25",
        published_at: "March 12, 2025",
    },
    {
        title: "Department of Agriculture Conducts Training on Climate-Resilient Farming",
        image: "https://images.unsplash.com/photo-1598514982881-47d0f8f0c66b",
        published_at: "March 10, 2025",
    },
    {
        title: "DA Distributes Fertilizer Subsidies to Local Farmers",
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
        published_at: "March 08, 2025",
    },
    {
        title: "Agricultural Fair Highlights Local Produce and Innovation",
        image: "https://images.unsplash.com/photo-1524593119771-d7a4b0eec6cb",
        published_at: "March 05, 2025",
    },
    {
        title: "New Irrigation System Improves Farm Productivity in Rural Areas",
        image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3",
        published_at: "March 02, 2025",
    },
    {
        title: "DA Region IX Strengthens Partnership with Local Cooperatives",
        image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d",
        published_at: "February 27, 2025",
    },
    {
        title: "Farm-to-Market Roads Project Benefits Remote Communities",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        published_at: "February 24, 2025",
    },
    {
        title: "Livestock Health Program Rolled Out Across the Region",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a",
        published_at: "February 20, 2025",
    },
    {
        title: "DA Promotes Sustainable Agriculture Practices for Future Generations",
        image: "https://images.unsplash.com/photo-1505483531331-8325e2e7c01c",
        published_at: "February 18, 2025",
    },
];

/* ================= COMPONENT ================= */

const NewsList = () => {
    const [latest, ...others] = newsData;

    return (
        <section className="space-y-10">
            
            {/* Latest News */}
            <LatestNews data={latest} />

            {/* Other News */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {others.map((item, i) => (
                    <Row key={i} data={item} />
                ))}
            </div>
        </section>
    );
};

/* ================= LATEST NEWS ================= */

const LatestNews = ({ data }) => {
    return (
        <article className="relative h-[22rem] md:h-[28rem] rounded-md overflow-hidden shadow-xl bg-black">
            <img
                src={data.image}
                alt={data.title}
                className="absolute inset-0 w-full h-full object-cover opacity-80"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

            <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-10">
                <p className="flex items-center gap-2 text-sm text-[#D4A84B] mb-2">
                    <Calendar className="w-4 h-4" />
                    {data.published_at}
                </p>

                <h2 className="text-2xl md:text-4xl font-semibold text-white max-w-3xl leading-tight">
                    {data.title}
                </h2>
            </div>
        </article>
    );
};

/* ================= OTHER NEWS ================= */

const Row = ({ data }) => {
    return (
        <article className="bg-white border border-slate-200 rounded-md overflow-hidden hover:shadow-md transition">
            <div className="h-44 overflow-hidden">
                <img
                    src={data.image}
                    alt={data.title}
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="p-4 space-y-2">
                <p className="text-xs text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {data.published_at}
                </p>

                <h3 className="text-sm font-semibold text-slate-800 line-clamp-2">
                    {data.title}
                </h3>
            </div>
        </article>
    );
};

export default NewsList;
