import { Eye, Pencil, Trash2 } from "lucide-react";

const ServiceList = ({ list = services }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <table className="w-full border-collapse">
        {/* Table Head */}
        <thead className="bg-gray-50 border-b">
          <tr className="text-left text-sm text-gray-600">
            <th className="px-5 py-3 font-semibold">Service Name</th>
            <th className="px-5 py-3 font-semibold">Description</th>
            <th className="px-5 py-3 font-semibold">Actions</th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {list.length ? (
            list.map((item, i) => <Row key={i} data={item} />)
          ) : (
            <tr>
              <td
                colSpan={4}
                className="text-sm text-gray-500 text-center py-6"
              >
                No services found for the Department of Agriculture
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

const Row = ({ data }) => {
  return (
    <tr className="border-b last:border-b-0 hover:bg-gray-50 transition group">
      {/* Service Name */}
      <td className="px-5 py-4">
        <p className="font-medium text-sm text-gray-800 group-hover:text-green-700 transition">
          {data.name}
        </p>
      </td>

      {/* Description */}
      <td className="px-5 py-4 text-sm text-gray-600">
        {data.description}
      </td>

      {/* Actions */}
      <td className="px-5 py-4">
        <div className="flex gap-2 transition">
          <ActionBtn icon={<Eye />} />
          <ActionBtn icon={<Pencil />} />
          <ActionBtn icon={<Trash2 />} danger />
        </div>
      </td>
    </tr>
  );
};

const ActionBtn = ({ icon, danger = false }) => {
  return (
    <button
      className={`
        p-2 rounded-md border transition
        ${
          danger
            ? "border-red-200 text-red-600 hover:bg-red-50"
            : "border-gray-200 text-gray-600 hover:bg-gray-100"
        }
      `}
    >
      {icon}
    </button>
  );
};

const services = [
  {
    name: "Farmer Registration",
    description: "Registration of farmers for government assistance programs",
    status: "active",
  },
  {
    name: "Agricultural Subsidy Application",
    description: "Apply for fertilizer and seed subsidies",
    status: "active",
  },
  {
    name: "Crop Insurance Program",
    description: "Insurance coverage for crop losses due to calamities",
    status: "draft",
  },
  {
    name: "Livestock Assistance",
    description: "Support services for livestock farmers",
    status: "inactive",
  },
];


export default ServiceList;
