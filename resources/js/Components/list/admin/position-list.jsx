import { useConfirm } from "@/context-provider/confirmation-context";
import ListContext from "@/context-provider/list-context";
import { useToast } from "@/context-provider/output-toast-context";
import { APICall } from "@/helpers/api-caller";
import { Trash2 } from "lucide-react";
import { useContext } from "react";

const PositionList = ({ list }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <table className="w-full border-collapse">
        {/* Table Head */}
        <thead className="bg-gray-50 border-b">
          <tr className="text-left text-sm text-gray-600">
            <th className="px-5 py-3 font-semibold">#</th>
            <th className="px-5 py-3 font-semibold">Position Name</th>
            <th className="px-5 py-3 font-semibold text-right">Actions</th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {list.length ? (
            list.map((item, i) => <Row key={i} data={item} i={i} />)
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

    const { showToast } = useToast()
    const { showConfirm } = useConfirm()
    const { setter } = useContext(ListContext)

    const handleDelete = (i) => {
        const f = new FormData()
        f.append('id', data.id)

        showConfirm({
            title: 'Delete ' + data.name,
            message: `All Employees That Are ${data.name} Will Be Deleted. Are You Sure You Want To Delete It?`,
            onProceed: ({ done, setLoading }) => {
                setLoading(true)
                new APICall({
                    link: '/settings/position/delete',
                    method: 'POST',
                    setter: (e) => setter(e.list),
                    data: f,
                    onSuccess: () => {
                        showToast('Selected Position Has Been Deleted Successfully', 'success')
                        setLoading(false)
                        done()
                    },
                    onError: () => {
                        showToast('There Was An Error While Deleting Position', 'error')
                        setLoading(false)
                        done()
                    }
                }).fetch()
            }
        })
    }
  return (
    <tr className="border-b last:border-b-0 text-sm hover:bg-gray-50 transition group">
      {/* Service Name */}
      <td className="px-5 py-2">
        <p className="font-medium text-gray-800 group-hover:text-green-700 transition">
          {i + 1}.
        </p>
      </td>
      {/* Service Name */}
      <td className="px-5 py-2">
        <p className="font-medium text-gray-800 group-hover:text-green-700 transition">
          {data.name}
        </p>
      </td>

      {/* Actions */}
      <td className="px-5 py-2 text-right">
        <div className="flex justify-end gap-2 transition">
          <ActionBtn icon={<Trash2 />} danger onClick={handleDelete} />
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


export default PositionList