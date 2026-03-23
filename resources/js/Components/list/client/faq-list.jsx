import QRCode from "@/Components/other/qr-code";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState, useEffect } from "react";

/* ---------------- GROUP BY CATEGORY ---------------- */
const groupByCategory = (list) => {
  return list.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});
};

const FAQList = ({ list = [] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(list.length / itemsPerPage);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
    if (list.length === 0) {
      setCurrentPage(1);
    }
  }, [list.length, currentPage, totalPages]);

  const paginatedList = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return list.slice(start, end);
  }, [list, currentPage]);

  const grouped = useMemo(() => groupByCategory(paginatedList), [paginatedList]);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="space-y-8">
      {list.length === 0 ? (
        <div className="text-center text-gray-500 py-10">
          No FAQs available
        </div>
      ) : (
        <>
          {Object.entries(grouped).map(([category, items]) => (
            <section key={category} className="space-y-4">
              <h2 className="text-xl font-bold text-green-700 border-b pb-2">
                {category}
              </h2>

              <div className="space-y-3">
                {items.map((item, i) => (
                  <Row
                    key={item.id ?? i}
                    data={item}
                    i={(currentPage - 1) * itemsPerPage + i + 1}
                  />
                ))}
              </div>
            </section>
          ))}

          {list.length > itemsPerPage && (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
              <p className="text-sm text-gray-500">
                Showing{" "}
                <span className="font-medium text-gray-700">
                  {(currentPage - 1) * itemsPerPage + 1}
                </span>{" "}
                to{" "}
                <span className="font-medium text-gray-700">
                  {Math.min(currentPage * itemsPerPage, list.length)}
                </span>{" "}
                of <span className="font-medium text-gray-700">{list.length}</span>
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
        </>
      )}
    </div>
  );
};

const Row = ({ data, i }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
      <div
        onClick={() => setOpen(!open)}
        className="
          px-5 py-4
          cursor-pointer
          hover:bg-gray-50
          transition
        "
      >
        <div className="flex gap-3">
          <ChevronDown
            className={`w-5 h-5 transition-transform ${
              open ? "rotate-180 text-green-600" : "text-gray-400"
            }`}
          />

          <div>
            <span className="font-medium text-gray-800">
              {i}. {data.question}
            </span>
            <div className="text-xs text-gray-500 mt-1">
              Since {data.created_at}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 py-4 space-y-4 border-t bg-gray-50">
              <p className="text-sm text-gray-700 leading-relaxed">
                {data.answer}
              </p>

              {data.url?.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                  {data.url.map((u, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col items-center p-3 rounded-lg border bg-white"
                    >
                      <QRCode data={u.url} />
                      <span className="mt-2 text-xs text-gray-600 text-center">
                        {u.name}
                      </span>
                      <span className="mt-2 text-xs">Or</span>
                      <span className="mt-2 text-xs text-blue-600 text-center">
                        <a href={u.url} target="_blank" className="underline">
                          Click Here
                        </a>
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FAQList;