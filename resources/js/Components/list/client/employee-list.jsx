import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Building2, ChevronLeft, ChevronRight } from "lucide-react";

const listVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

const EmployeeList = ({ list = [] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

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

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="grid gap-4">
      <motion.div
        variants={listVariants}
        initial="hidden"
        animate="show"
        className="grid gap-4 pr-2"
      >
        {list.length !== 0 ? (
          paginatedList.map((e, i) => <Card data={e} key={i} />)
        ) : (
          <div className="text-center text-gray-400 text-lg py-10">
            No employees available
          </div>
        )}
      </motion.div>

      {list.length > 0 && (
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
    </div>
  );
};

const Card = ({ data }) => {
  return (
    <motion.div
      variants={cardVariants}
      className="
        p-4 rounded-xl border border-gray-100
        hover:border-green-600 hover:shadow-md
        transition-all cursor-pointer group bg-white relative
      "
    >
      <div className="flex items-start gap-4">
        <img
          src={`/images/profile-pic/${data.profile_picture}`}
          className="
            w-[5rem] h-[5rem] rounded-full object-cover
            border-2 border-gray-100
            group-hover:border-green-600 transition-colors
          "
        />

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-[#1B4332] text-[1.5em] group-hover:text-[#2D6A4F] transition-colors">
            {data.first_name} {data.middle_name} {data.last_name}
          </h3>

          <p className="text-[1em] text-gray-600 mb-2">{data.position}</p>

          <div className="flex items-center gap-2 text-[0.8em] text-gray-500 flex-wrap">
            <span className="px-2 py-0.5 bg-gray-100 rounded-full">
              <Building2 className="w-4 h-4 inline mr-1" /> {data.department}
            </span>
            <span>{data.id_number}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EmployeeList;