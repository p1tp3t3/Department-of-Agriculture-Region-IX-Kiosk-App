import ListContext from "@/context-provider/list-context";
import { Calendar } from "lucide-react";
import { useContext } from "react";

const NewsList = ({ list = null }) => {

    if(list === null){
        return <Skeleton />
    }

    if(list.length === 0){
        return (
            <div className="text-center py-10 text-gray-500">
                No News Available
            </div>
        )
    }

    const [latest, ...others] = list;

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

/* ================= SKELETON ================= */

const Skeleton = () => {
    return (
        <section className="space-y-10 animate-pulse">

            {/* Latest Skeleton */}
            <div className="h-[22rem] md:h-[28rem] rounded-md bg-gray-200"/>

            {/* Cards Skeleton */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[...Array(3)].map((_,i) => (
                    <div key={i} className="bg-white border rounded-md overflow-hidden">
                        <div className="h-44 bg-gray-200"/>
                        <div className="p-4 space-y-3">
                            <div className="h-3 w-24 bg-gray-200 rounded"/>
                            <div className="h-4 w-full bg-gray-200 rounded"/>
                            <div className="h-4 w-3/4 bg-gray-200 rounded"/>
                        </div>
                    </div>
                ))}
            </div>

        </section>
    )
}

/* ================= LATEST NEWS ================= */

const LatestNews = ({ data }) => {
    const { viewInfo } = useContext(ListContext)

    return (
        <article
            className="relative h-[22rem] md:h-[28rem] rounded-md overflow-hidden shadow-xl bg-black"
            onClick={() => viewInfo(data.url)}
        >
            <img
                src={`/images/news/${data.picture}`}
                alt={data.title}
                className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

            <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-10">
                <p className="flex items-center gap-2 text-sm text-[#D4A84B] mb-2">
                    <Calendar className="w-4 h-4" />
                    {data.created_at}
                </p>

                <h2 className="text-2xl md:text-4xl font-semibold text-white max-w-3xl leading-tight">
                    {data.title}
                </h2>
            </div>
        </article>
    );
};

/* ================= ROW ================= */

const Row = ({ data }) => {
    const { viewInfo } = useContext(ListContext)

    return (
        <article
            className="bg-white border border-slate-200 rounded-md overflow-hidden hover:shadow-md transition"
            onClick={() => viewInfo(data.url)}
        >
            <div className="h-44 overflow-hidden">
                <img
                    src={`/images/news/${data.picture}`}
                    alt={data.title}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="p-4 space-y-2">
                <p className="text-xs text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {data.created_at}
                </p>

                <h3 className="text-sm font-semibold text-slate-800 line-clamp-2">
                    {data.title}
                </h3>

                <p className="text-sm text-slate-800 line-clamp-2">
                    {data.short_description}
                </p>
            </div>
        </article>
    );
};

export default NewsList;