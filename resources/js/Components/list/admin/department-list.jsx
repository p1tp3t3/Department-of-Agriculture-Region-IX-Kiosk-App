import { Building2, Users2, Pencil, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import ListContext from "@/context-provider/list-context";
import { useContext, useEffect, useMemo, useState } from "react";
import { useToast } from "@/context-provider/output-toast-context";
import { useConfirm } from "@/context-provider/confirmation-context";
import { APICall } from "@/helpers/api-caller";
import { useImageViewer } from "@/context-provider/image-view-provider";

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

const DepartmentList = ({ list = [] }) => {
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
        className="grid md:grid-cols-2 gap-4 pr-2"
      >
        {paginatedList.map((e, i) => <Card key={i} data={e} />)}
      </motion.div>

      {list.length > 0 && (
        <div className="flex items-center justify-between pt-2">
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

          <div className="flex items-center gap-2">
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
  )
}


const Card = ({ data }) => {
  const { showConfirm } = useConfirm(),
        { setter, editInfo }  = useContext(ListContext),
        { showToast } = useToast(),
        { viewImage } = useImageViewer()

  const location = data?.location != null ? JSON.parse(data?.location).map(el => `/images/facility-location/${el}`) : []
  const handleDelete = () => {
    showConfirm({
      title: "Delete " + data.name,
      message: `All Employees linked to ${data.name} will be deleted. Continue?`,
      onProceed: ({ done, setLoading }) => {
        setLoading(true)
        new APICall({
          link: '/floor-directory/facility/delete',
          method: 'POST',
          data: { building_id: data.building_id, facility_id: data.facility_id, floor_id: data.floor_id },
          setter: (e) => setter(e.list),
          onSuccess: () => {
            showToast('Selected Facility Has Been Deleted Successfully', 'success')
            setLoading(false)
            done()
          },
          onError: () => {
            showToast('There Was An Error While Deleting Selected Facility', 'error')
            setLoading(false)
            done()
          }
        }).fetch()
      },
    })
  }

  return (
    <motion.div
      variants={cardVariants}
      className="
        bg-white
        border border-gray-100
        rounded-xl
        overflow-hidden
        group
        transition-all
        hover:shadow-lg
      "
    >
      {/* IMAGE (TOP) */}
      <div className="relative h-44 w-full overflow-hidden">
        <img
          src={`/images/facility/${data.picture}`}
          alt={data.name}
          className="
            w-full h-full
            object-cover
            transition-transform
            duration-500
            group-hover:scale-105
          "
        />

        {/* Action Buttons */}
        <div
          className="
            absolute top-2 right-2 flex gap-2
            transition-opacity
          "
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            className="p-2 bg-white/90 rounded-lg shadow text-gray-700 hover:text-green-600 transition"
            onClick={() => editInfo(data)}
          >
            <Pencil className="w-4 h-4" />
          </button>

          <button
            onClick={handleDelete}
            className="p-2 bg-white/90 rounded-lg shadow text-gray-700 hover:text-red-600 transition"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* DETAILS (BOTTOM) */}
      <div className="p-5 space-y-3">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-100 text-green-700">
            <Building2 className="w-5 h-5" />
          </div>

          <h3 className="text-lg font-semibold text-gray-800">
            {data.name || "Department Name"}
          </h3>
        </div>

        {/* Location */}
        <p className="text-sm text-gray-500">
          {data.building} • {data.floor}
        </p>

        <div>
          <span>
            <p className="text-sm text-gray-500 underline cursor-pointer" onClick={() => viewImage('carousel', location, 0)}>View Office Location</p>
          </span>
        </div>

        {/* Description */}
        {data.description && (
          <p className="text-sm text-gray-600 line-clamp-2">
            {data.description}
          </p>
        )}

        {/* Members */}
        {data.count !== undefined && (
          <div className="flex items-center gap-1 text-sm font-medium text-gray-700">
            <Users2 className="w-4 h-4" />
            <span>
              {data.count} {data.count > 1 ? "Members" : "Member"}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default DepartmentList