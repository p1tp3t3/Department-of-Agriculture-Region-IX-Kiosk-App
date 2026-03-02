import { motion } from "framer-motion";
import { Building2 } from "lucide-react";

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
      className="grid gap-4 pr-2"
    >
      {list.length != 0
      ?
      list.map((e, i) => (
        <Card data={e} key={i} />
      ))
      :
      <div className="text-center text-gray-400 text-lg py-10">
        No employees available
      </div>}
    </motion.div>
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
            w-[7rem] h-[7rem] rounded-full object-cover
            border-2 border-gray-100
            group-hover:border-green-600 transition-colors
          "
        />

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-[#1B4332] text-[1.8em] group-hover:text-[#2D6A4F] transition-colors">
            {data.first_name} {data.middle_name} {data.last_name}
          </h3>
          <p className="text-[1.2em] text-gray-600 mb-2">{data.position}</p>

          <div className="flex items-center gap-2 text-[1em] text-gray-500">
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
