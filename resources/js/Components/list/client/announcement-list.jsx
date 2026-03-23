import { Megaphone, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

const AnnouncementList = ({ list = [] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  if (!list.length) return null;

  const [latest, ...others] = list;

  const totalPages = Math.ceil(others.length / itemsPerPage);

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return others.slice(start, start + itemsPerPage);
  }, [others, currentPage]);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <section className="space-y-6">

      {/* LATEST */}
      <div className="border border-green-200 rounded-xl bg-green-600 p-6 text-white">
        <div className="flex items-start gap-4">

          <Megaphone className="w-7 h-7 mt-1" />

          <div className="flex-1">
            <p className="text-xs uppercase tracking-wide mb-1">
              Latest Announcement
            </p>

            <h2 className="font-bold text-2xl">
              {latest.title}
            </h2>

            <p className="mt-3 text-lg">
              {latest.description}
            </p>

            <div className="flex items-center gap-2 mt-4 text-sm">
              <Calendar className="w-4 h-4" />
              {latest.created_at}
            </div>
          </div>

        </div>
      </div>

      {/* OTHER ANNOUNCEMENTS */}
      <div className="divide-y border rounded-lg overflow-hidden bg-white">
        {paginated.map((item, i) => (
          <Row key={i} data={item} />
        ))}
      </div>

      {/* PAGINATION */}
      {others.length > itemsPerPage && (
        <div className="flex justify-center items-center gap-2">

          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2 border rounded-md hover:bg-gray-100 disabled:opacity-40"
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => goToPage(page)}
              className={`px-3 py-1 rounded-md text-sm border ${
                currentPage === page
                  ? "bg-green-600 text-white border-green-600"
                  : "hover:bg-gray-100"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2 border rounded-md hover:bg-gray-100 disabled:opacity-40"
          >
            <ChevronRight size={16} />
          </button>

        </div>
      )}

    </section>
  );
};

/* ROW */

const Row = ({ data }) => {
  return (
    <div className="p-4 flex gap-4">

      <div className="text-green-700 mt-1">
        <Megaphone className="w-5 h-5" />
      </div>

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

export default AnnouncementList;