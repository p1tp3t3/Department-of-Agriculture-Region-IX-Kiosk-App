import ListContext from "@/context-provider/list-context";
import { motion } from "framer-motion";
import { ChevronRight, ClipboardList, ChevronLeft, ChevronRight as Next } from "lucide-react";
import { useContext, useMemo, useState } from "react";

const ServiceList = ({ list = [] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const totalPages = Math.ceil(list.length / itemsPerPage);

  const paginatedList = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return list.slice(start, start + itemsPerPage);
  }, [list, currentPage]);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="w-full space-y-4">

      {/* LIST */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          show: { transition: { staggerChildren: 0.08 } },
        }}
        className="grid gap-4"
      >
        {list.length === 0 && (
          <div className="text-center text-gray-400 text-lg py-10">
            No services available
          </div>
        )}

        {paginatedList.map((service, index) => (
          <ServiceRow key={index} service={service} />
        ))}
      </motion.div>

      {/* PAGINATION */}
      {list.length > itemsPerPage && (
        <div className="flex justify-center items-center gap-2 pt-3">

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
            <Next size={16} />
          </button>

        </div>
      )}

    </div>
  );
};

export default ServiceList;


/* SERVICE ROW */

const ServiceRow = ({ service }) => {
  const { viewInfo } = useContext(ListContext);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className="
      flex items-center justify-between
      bg-white
      border border-gray-200
      rounded-xl
      px-6 py-5
      cursor-pointer
      transition
      hover:border-green-600
      hover:shadow-md
    "
      onClick={() => viewInfo(service.id)}
    >
      <div className="flex items-center gap-5 min-w-0">

        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center text-green-700 flex-shrink-0">
          <ClipboardList className="w-7 h-7" />
        </div>

        <div className="">
          <h3 className="text-[clamp(1.2rem,2vw,1.4rem)] font-semibold text-gray-800">
            {service.name}
          </h3>

          {service.created_at && (
            <p className="text-gray-500 text-sm">{service.created_at}</p>
          )}

          {service.department && (
            <p className="mt-2">
              <span className="bg-gray-200 px-2 py-1 rounded-full text-xs">
                {service.department}
              </span>
            </p>
          )}

          {service.description && (
            <p className="text-gray-500 text-sm line-clamp-1">
              {service.description}
            </p>
          )}
        </div>
      </div>

      <ChevronRight className="w-7 h-7 text-gray-400" />
    </motion.div>
  );
};