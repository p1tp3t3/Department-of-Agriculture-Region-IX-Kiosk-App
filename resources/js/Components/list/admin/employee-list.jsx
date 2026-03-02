import { useContext } from "react";
import { motion } from "framer-motion";
import ListContext from "@/context-provider/list-context";
import { Pencil, Trash2 } from "lucide-react";
import { useConfirm } from "@/context-provider/confirmation-context";
import { useToast } from "@/context-provider/output-toast-context";
import { APICall } from "@/helpers/api-caller";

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

const EmployeeList = ({ list }) => {
  return (
    <motion.div
      variants={listVariants}
      initial="hidden"
      animate="show"
      className="grid md:grid-cols-2 gap-4 pr-2"
    >
      {list.map((e, i) => (
        <Card data={e} key={i} />
      ))}
    </motion.div>
  );
};

const Card = ({ data }) => {

  const { editInfo, setter } = useContext(ListContext)
  const { showConfirm } = useConfirm(),
        { showToast } = useToast()

  const handleDelete = () => {
    showConfirm({
      title: `Delete Employee ${data.id_number}`,
      message:
        "This employee will be deleted permanently. Are you sure?",
      onProceed: ({ done, setLoading }) => {
        setLoading(true)
        new APICall({
          link: '/employee/delete',
          method: 'POST',
          data: { id: data.id_number },
          setter: (e) => setter(e.list),
          onSuccess: () => {
            showToast('Selected Employee Has Been Deleted Successfully', 'success')
            setLoading(false)
            done()
          },
          onError: () => {
            showToast('There Was An Error While Deleting Selected Employee', 'error')
            setLoading(false)
            done()
          }
        }).fetch()
      },
    });
  }

  return (
    <motion.div
      variants={cardVariants}
      className="
        p-4 rounded-xl border border-gray-100
        hover:border-green-600 hover:shadow-md
        transition-all cursor-pointer group bg-white relative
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
          onClick={() => editInfo(data)}
        >
          <Pencil className="w-4 h-4" />
        </button>

        <button
          className="
            p-2 rounded-lg bg-white border border-gray-200
            text-gray-600 hover:text-red-600 hover:bg-red-50
            transition
          "
          onClick={handleDelete}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      <div className="flex items-start gap-4">
        <img
          src={`/images/profile-pic/${data.profile_picture}`}
          className="
            w-16 h-16 rounded-full object-cover
            border-2 border-gray-100
            group-hover:border-green-600 transition-colors
          "
        />

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-[#1B4332] group-hover:text-[#2D6A4F] transition-colors">
            {data.first_name} {data.middle_name} {data.last_name}
          </h3>
          <p className="text-sm text-gray-600 mb-2">{data.position}</p>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="px-2 py-0.5 bg-gray-100 rounded-full">
              {data.department}
            </span>
            <span>{data.id_number}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EmployeeList;
