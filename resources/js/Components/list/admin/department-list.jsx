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


const Card = ({ data, onEdit, onDelete }) => {
  const { setter } = useContext(ListContext);

  const { showToast } = useToast()
  const { showConfirm } = useConfirm()

  const handleDelete = (i) => {
    showConfirm({
      title: 'Delete ' + data.name,
      message: `All Employees That Are Linked To The ${data.name} Will Be Deleted. Are You Sure You Want To Delete It?`,
      onProceed: () => {
        alert('test delete')
      }
    })
  }

  return (
    <motion.div
      variants={cardVariants}
      className="
        relative
        p-5
        rounded-xl
        border border-gray-100
        bg-white
        cursor-pointer
        transition-all
        group
        hover:border-green-600
        hover:shadow-lg
        flex
        gap-3
      "
    >
      {/* Action Buttons */}
      <div
        className="
          absolute top-3 right-3 flex gap-2
          opacity-0 group-hover:opacity-100
          transition-opacity
        "
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="
            p-2 rounded-lg bg-white border border-gray-200
            text-gray-600 hover:text-green-600 hover:bg-green-50
            transition
          "
        >
          <Pencil className="w-4 h-4" />
        </button>

        <button
          onClick={() => handleDelete(data.id)}
          className="
            p-2 rounded-lg bg-white border border-gray-200
            text-gray-600 hover:text-red-600 hover:bg-red-50
            transition
          "
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Icon / Avatar */}
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-100 text-green-600 group-hover:bg-green-200 transition">
        <Building2 className="w-6 h-6" />
      </div>

      {/* Content */}
      <div className="grid gap-2">
        <h3 className="text-lg font-semibold text-gray-800 group-hover:text-green-700 transition">
          {data.name || "Department Name"}
        </h3>

        <p className="text-sm text-gray-500">
          {data.building} ({data.floor})
        </p>

        {data.description && (
          <p className="text-sm text-gray-500 line-clamp-2">
            {data.description}
          </p>
        )}

        {data.count !== undefined && (
          <div className="text-sm flex gap-1 items-center text-gray-700 font-medium">
            <Users2 className="w-5 h-5" />
            <span>
              {data.count} {data.count > 1 ? "Members" : "Member"}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
};



export default DepartmentList