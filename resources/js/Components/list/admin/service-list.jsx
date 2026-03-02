import { Eye, Pencil, Trash2 } from "lucide-react";
import { useConfirm } from "@/context-provider/confirmation-context";
import { useToast } from "@/context-provider/output-toast-context";
import { APICall } from "@/helpers/api-caller";
import { useContext } from "react";
import ListContext from "@/context-provider/list-context";

const ServiceList = ({ list = services }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <table className="w-full border-collapse">
        {/* Table Head */}
        <thead className="bg-gray-50 border-b">
          <tr className="text-left text-sm text-gray-600">
            <th className="px-5 py-3 font-semibold">#</th>
            <th className="px-5 py-3 font-semibold">Service Name</th>
            <th className="px-5 py-3 font-semibold">Department Under</th>
            <th className="px-5 py-3 font-semibold">Description</th>
            <th className="px-5 py-3 font-semibold">Actions</th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {list.length ? (
            list.map((item, i) => <Row key={i} data={item} i={i + 1}/>)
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

const Row = ({ data, i }) => {
  const { showConfirm } = useConfirm()
  const { showToast } = useToast()
  const { setter } = useContext(ListContext)


  const handleDelete = () => {
    showConfirm({
      title: 'Delete ' + data.name,
      message: `The Service ${data.name} Will Be Deleted. Are You Sure You Want To Delete It?`,
      onProceed: ({done, setLoading}) => {
        setLoading(true)
        new APICall({
          link: '/service/delete',
          data: { id: data.id },
          setter: (e) => setter(e.list),
          onSuccess: () => {
            showToast(`Selected Service Has Been Deleted Successfully`, 'success')
            setLoading(false)
            done()
          },
          onError: () => {
            showToast('There Was An Error While Deleting Selected Service', 'error')
            setLoading(false)
            done()
          },
        }).fetch()
      }
    })
  }
  return (
    <tr className="border-b last:border-b-0 hover:bg-gray-50 transition group">
      {/* Service Name */}
      <td className="px-5 py-4">
        <p className="font-medium text-sm text-gray-800 group-hover:text-green-700 transition">
          {i}.
        </p>
      </td>
      <td className="px-5 py-4">
        <p className="font-medium text-sm text-gray-800 group-hover:text-green-700 transition">
          {data.name}
        </p>
      </td>

      <td className="px-5 py-4">
        <p className="font-medium text-sm text-gray-800 group-hover:text-green-700 transition">
          {data.department}
        </p>
      </td>

      {/* Description */}
      <td className="px-5 py-4 text-sm text-gray-600">
        {data.description}
      </td>

      {/* Actions */}
      <td className="px-5 py-4">
        <div className="flex gap-2 transition">
          <a href={`/services/${data.pdf_file}`} target="_blank">
            <ActionBtn icon={<Eye className="w-4 h-4" />} />
          </a>
          <ActionBtn icon={<Pencil className="w-4 h-4" />} />
          <ActionBtn icon={<Trash2 className="w-4 h-4" />} onClick={handleDelete} danger />
        </div>
      </td>
    </tr>
  );
};

const ActionBtn = ({ icon, danger = false, onClick }) => {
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
      onClick={onClick}
    >
      {icon}
    </button>
  );
};

const services = [
  {
    name: "Farmer Registration",
    description: "Registration of farmers for government assistance programs",
  },
  {
    name: "Agricultural Subsidy Application",
    description: "Apply for fertilizer and seed subsidies",
  },
  {
    name: "Crop Insurance Program",
    description: "Insurance coverage for crop losses due to calamities",
  },
  {
    name: "Livestock Assistance",
    description: "Support services for livestock farmers",
  },
];


export default ServiceList;
