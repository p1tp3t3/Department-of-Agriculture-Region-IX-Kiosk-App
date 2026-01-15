import { Link } from "@inertiajs/react";

const QuantityCard = ({ icon, label, count, route }) => {
  return (
    <Link href={route} className="w-full">
      <div
        className="
          flex 
          gap-3
          group
          bg-white rounded-xl
          p-5
          shadow-sm
          border border-gray-200
          hover:shadow-md hover:-translate-y-1
          transition-all duration-200
          cursor-pointer
        "
      >
        {/* Icon */}
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-100 text-green-700">
            {icon}
          </div>
        </div>

        <div>
            {/* Count */}
            <div className="text-2xl font-semibold text-gray-900">
                {count}
            </div>

            {/* Label */}
            <div className="text-[0.75em] text-gray-500">
                {label}
            </div>
        </div>
      </div>
    </Link>
  );
};

export default QuantityCard;
