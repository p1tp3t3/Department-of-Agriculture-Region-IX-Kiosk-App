import { useConfirm } from "@/context-provider/confirmation-context";
import ListContext from "@/context-provider/list-context";
import { useToast } from "@/context-provider/output-toast-context";
import { APICall } from "@/helpers/api-caller";
import {
  Trash2,
  Pencil,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useContext, useMemo, useState } from "react";

const PositionList = ({ list = [] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(list.length / itemsPerPage);

  const paginatedList = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return list.slice(start, start + itemsPerPage);
  }, [list, currentPage]);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <table className="w-full border-collapse">
        <thead className="bg-gray-50 border-b">
          <tr className="text-left text-sm text-gray-600">
            <th className="px-5 py-3">#</th>
            <th className="px-5 py-3">Position Name</th>
            <th className="px-5 py-3">Added Since</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {list.length ? (
            paginatedList.map((item, i) => (
              <Row
                key={item.id}
                data={item}
                i={(currentPage - 1) * itemsPerPage + i}
              />
            ))
          ) : (
            <tr>
              <td colSpan={4} className="text-center py-6 text-gray-500">
                No position found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      {list.length > 0 && (
        <div className="flex justify-between items-center px-5 py-4 border-t bg-gray-50">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-medium">
              {(currentPage - 1) * itemsPerPage + 1}
            </span>{" "}
            to{" "}
            <span className="font-medium">
              {Math.min(currentPage * itemsPerPage, list.length)}
            </span>{" "}
            of {list.length}
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 border rounded-md disabled:opacity-50"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => goToPage(p)}
                className={`px-3 py-1 rounded-md ${
                  currentPage === p
                    ? "bg-green-600 text-white"
                    : "border hover:bg-gray-100"
                }`}
              >
                {p}
              </button>
            ))}

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 border rounded-md disabled:opacity-50"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* ================= ROW ================= */

const Row = ({ data, i }) => {
  const { showToast } = useToast();
  const { showConfirm } = useConfirm();
  const { setter } = useContext(ListContext);

  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(data.name);

  /* ===== DELETE ===== */
  const handleDelete = () => {
    const f = new FormData();
    f.append("id", data.id);

    showConfirm({
      title: "Delete " + data.name,
      message: `All employees under this position will be deleted.`,
      onProceed: ({ done, setLoading }) => {
        setLoading(true);

        new APICall({
          link: "/settings/position/delete",
          method: "POST",
          setter: (e) => setter(e.list),
          data: f,
          onSuccess: () => {
            showToast("Deleted successfully", "success");
            setLoading(false);
            done();
          },
          onError: () => {
            showToast("Delete failed", "error");
            setLoading(false);
            done();
          },
        }).fetch();
      },
    });
  };

  /* ===== SAVE EDIT ===== */
  const handleSave = () => {
    if (!value.trim() || value === data.name) {
      setEditing(false);
      return;
    }

    const f = new FormData();
    f.append("id", data.id);
    f.append("name", value);

    new APICall({
      link: "/settings/position/update",
      method: "POST",
      setter: (e) => setter(e.list),
      data: f,
      onSuccess: () => {
        showToast("Updated successfully", "success");
        setEditing(false);
      },
      onError: () => {
        showToast("Update failed", "error");
      },
    }).fetch();
  };

  return (
    <tr className="border-b text-sm hover:bg-gray-50">
      <td className="px-5 py-2">{i + 1}.</td>

      {/* Editable Field */}
      <td className="px-5 py-2">
        {editing ? (
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="px-2 py-1 rounded w-full text-sm  focus:ring-green-500 focus:border-green-500 text-gray-900 border border-gray-300 placeholder-gray-400"
            autoFocus
          />
        ) : (
          <span className="font-medium">{data.name}</span>
        )}
      </td>

      <td className="px-5 py-2 text-gray-600">{data.created_at}</td>

      {/* Actions */}
      <td className="px-5 py-2 text-right">
        <div className="flex justify-end gap-2">
          {editing ? (
            <>
              <ActionBtn icon={<Check size={16} />} onClick={handleSave} />
              <ActionBtn icon={<X size={16} />} onClick={() => setEditing(false)} />
            </>
          ) : (
            <>
              <ActionBtn
                icon={<Pencil size={16} />}
                onClick={() => {
                  setValue(data.name)
                  setEditing(true)
                }}
              />
              <ActionBtn
                icon={<Trash2 size={16} />}
                danger
                onClick={handleDelete}
              />
            </>
          )}
        </div>
      </td>
    </tr>
  );
};

/* ================= BUTTON ================= */

const ActionBtn = ({ icon, danger = false, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`p-2 border rounded-md ${
        danger
          ? "text-red-600 border-red-200 hover:bg-red-50"
          : "text-gray-600 border-gray-200 hover:bg-gray-100"
      }`}
    >
      {icon}
    </button>
  );
};

export default PositionList;