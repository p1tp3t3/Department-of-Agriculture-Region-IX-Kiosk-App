import { Building2, User2, Users2, Pencil, Trash2  } from "lucide-react";
import { motion } from "framer-motion";
import ListContext from "@/context-provider/list-context";
import { useContext } from "react";
import { useToast } from "@/context-provider/output-toast-context";
import { useConfirm } from "@/context-provider/confirmation-context";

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

const DepartmentList = ({ list }) => {
    
    return (
        <motion.div
            variants={listVariants}
            initial="hidden"
            animate="show"
            className="grid md:grid-cols-2 gap-4 pr-2"
        >
            {list.map((e, i) => <Card data={e} />)}
        </motion.div>
    )
}


const Card = ({ data }) => {
  const { showConfirm } = useConfirm()

  const handleDelete = () => {
    showConfirm({
      title: "Delete " + data.name,
      message: `All Employees linked to ${data.name} will be deleted. Continue?`,
      onProceed: () => alert("test delete"),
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
            opacity-0 group-hover:opacity-100
            transition-opacity
          "
          onClick={(e) => e.stopPropagation()}
        >
          <button className="p-2 bg-white/90 rounded-lg shadow text-gray-700 hover:text-green-600 transition">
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