import { useConfirm } from "@/context-provider/confirmation-context";
import ListContext from "@/context-provider/list-context";
import { useToast } from "@/context-provider/output-toast-context";
import { APICall } from "@/helpers/api-caller";
import { Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { useContext, useMemo, useState } from "react";

const PositionList = ({ list }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(list.length / itemsPerPage);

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
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <table className="w-full border-collapse">
        {/* Table Head */}
        <thead className="bg-gray-50 border-b">
          <tr className="text-left text-sm text-gray-600">
            <th className="px-5 py-3 font-semibold">#</th>
            <th className="px-5 py-3 font-semibold">Position Name</th>
            <th className="px-5 py-3 font-semibold">Added Since</th>
            <th className="px-5 py-3 font-semibold text-right">Actions</th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {list.length ? (
            paginatedList.map((item, i) => (
              <Row
                key={i}
                data={item}
                i={(currentPage - 1) * itemsPerPage + i}
              />
            ))
          ) : (
            <tr>
              <td
                colSpan={5}
                className="text-sm text-gray-500 text-center py-6"
              >
                No position has been found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {list.length > 0 && (
        <div className="flex items-center justify-between px-5 py-4 border-t bg-gray-50">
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

      <td className="px-5 py-2">
        <p className="font-medium text-gray-800 group-hover:text-green-700 transition">
          {data.created_at}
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

export default PositionList;