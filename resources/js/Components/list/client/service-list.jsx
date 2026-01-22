import ListContext from "@/context-provider/list-context";
import { motion } from "framer-motion";
import { ChevronRight, ClipboardList } from "lucide-react";
import { useContext } from "react";

const ServiceList = ({ list = [
  {
    name: "Soil Testing Service",
    description: "Free soil analysis for farmers"
  },
  {
    name: "Seed Distribution",
    description: "Certified seeds for registered farmers"
  }
]
 }) => {
  return (
    <div className="w-full">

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

        {list.map((service, index) => (
          <ServiceRow key={index} service={service} />
        ))}
      </motion.div>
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
    onClick={() => viewInfo(true)}
  >
    {/* LEFT */}
    <div className="flex items-center gap-5 min-w-0">
      <div className="
        w-14 h-14
        rounded-full
        bg-green-100
        flex items-center justify-center
        text-green-700
      ">
        <ClipboardList className="w-7 h-7" />
      </div>

      <div className="min-w-0">
        <h3 className="text-[clamp(1.2rem,2vw,1.6rem)] font-semibold text-gray-800 truncate">
          {service.name}
        </h3>
        {service.description && (
          <p className="text-gray-500 text-[clamp(0.95rem,1.6vw,1.2rem)] line-clamp-1">
            {service.description}
          </p>
        )}
      </div>
    </div>

    {/* RIGHT */}
    <ChevronRight className="w-7 h-7 text-gray-400" />
  </motion.div>
)
};

