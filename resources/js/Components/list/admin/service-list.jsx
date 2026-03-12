import { Eye, Pencil, Trash2, ChevronLeft, ChevronRight, CheckSquare, X } from "lucide-react";
import { useConfirm } from "@/context-provider/confirmation-context";
import { useToast } from "@/context-provider/output-toast-context";
import { APICall } from "@/helpers/api-caller";
import { useContext, useEffect, useMemo, useState } from "react";
import ListContext from "@/context-provider/list-context";

const ServiceList = ({ list = [] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState([]);
  const itemsPerPage = 10;

  const { showConfirm } = useConfirm();
  const { showToast } = useToast();
  const { setter } = useContext(ListContext);

  const totalPages = Math.ceil(list.length / itemsPerPage);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
    if (list.length === 0) {
      setCurrentPage(1);
      setSelected([]);
    }
  }, [list.length, currentPage, totalPages]);

  const paginatedList = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return list.slice(start, end);
  }, [list, currentPage]);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const toggleSelectMode = () => {
    setSelectMode((prev) => !prev);
    setSelected([]);
  };

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((e) => e !== id)
        : [...prev, id]
    );
  };

  const pageIds = paginatedList.map((e) => e.id);
  const isAllPageSelected =
    pageIds.length > 0 && pageIds.every((id) => selected.includes(id));

  const toggleSelectAll = () => {
    if (isAllPageSelected) {
      setSelected((prev) => prev.filter((id) => !pageIds.includes(id)));
    } else {
      setSelected((prev) => [...new Set([...prev, ...pageIds])]);
    }
  };

  const handleBulkDelete = () => {
    if (selected.length === 0) return;

    showConfirm({
      title: "Delete Selected Services",
      message: `The ${selected.length} selected service(s) will be deleted. Are you sure?`,
      onProceed: ({ done, setLoading }) => {
        setLoading(true);
        new APICall({
          link: "/service/delete/bulk",
          data: { ids: selected },
          method: "POST",
          setter: (e) => setter(e.list),
          onSuccess: () => {
            showToast("Selected Services Have Been Deleted Successfully", "success");
            setSelected([]);
            setSelectMode(false);
            setLoading(false);
            done();
          },
          onError: () => {
            showToast("There Was An Error While Deleting Selected Services", "error");
            setLoading(false);
            done();
          },
        }).fetch();
      },
    });
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      {list.length > 0 && (
        <div className="flex items-center justify-end px-5 py-4 border-b bg-gray-50">
          <div className="flex items-center gap-2">
            <button
              onClick={toggleSelectMode}
              className={`px-3 py-2 rounded-md border text-sm flex items-center gap-2 transition ${
                selectMode
                  ? "border-red-200 text-red-600 hover:bg-red-50"
                  : "border-gray-200 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {selectMode ? <X size={16} /> : <CheckSquare size={16} />}
              {selectMode ? "Cancel Selection" : "Select"}
            </button>

            {selectMode && (
              <>
                <button
                  onClick={toggleSelectAll}
                  className="px-3 py-2 rounded-md border border-gray-200 text-sm text-gray-700 hover:bg-gray-100 transition"
                >
                  {isAllPageSelected ? "Unselect Page" : "Select Page"}
                </button>

                <button
                  onClick={handleBulkDelete}
                  disabled={selected.length === 0}
                  className="px-3 py-2 rounded-md border border-red-200 text-sm text-red-600 hover:bg-red-50 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Trash2 size={16} />
                  Delete Selected ({selected.length})
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <table className="w-full border-collapse">
        <thead className="bg-gray-50 border-b">
          <tr className="text-left text-sm text-gray-600">
            {selectMode && (
              <th className="px-5 py-3 font-semibold w-[50px]">
                <input
                  type="checkbox"
                  checked={isAllPageSelected}
                  onChange={toggleSelectAll}
                  className="w-4 h-4"
                />
              </th>
            )}
            <th className="px-5 py-3 font-semibold">#</th>
            <th className="px-5 py-3 font-semibold">Service Name</th>
            <th className="px-5 py-3 font-semibold">Department Under</th>
            <th className="px-5 py-3 font-semibold">Description</th>
            <th className="px-5 py-3 font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody>
          {list.length ? (
            paginatedList.map((item, i) => (
              <Row
                key={i}
                data={item}
                i={(currentPage - 1) * itemsPerPage + i + 1}
                selectMode={selectMode}
                selected={selected}
                toggleSelect={toggleSelect}
              />
            ))
          ) : (
            <tr>
              <td
                colSpan={selectMode ? 6 : 5}
                className="text-sm text-gray-500 text-center py-6"
              >
                No services found for the Department of Agriculture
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

const Row = ({ data, i, selectMode, selected, toggleSelect }) => {
  const { showConfirm } = useConfirm();
  const { showToast } = useToast();
  const { setter, editInfo } = useContext(ListContext);

  const handleDelete = () => {
    showConfirm({
      title: "Delete " + data.name,
      message: `The Service ${data.name} Will Be Deleted. Are You Sure You Want To Delete It?`,
      onProceed: ({ done, setLoading }) => {
        setLoading(true);
        new APICall({
          link: "/service/delete",
          data: { id: data.id },
          method: "POST",
          setter: (e) => setter(e.list),
          onSuccess: () => {
            showToast(`Selected Service Has Been Deleted Successfully`, "success");
            setLoading(false);
            done();
          },
          onError: () => {
            showToast("There Was An Error While Deleting Selected Service", "error");
            setLoading(false);
            done();
          },
        }).fetch();
      },
    });
  };

  return (
    <tr className="border-b last:border-b-0 hover:bg-gray-50 transition group">
      {selectMode && (
        <td className="px-5 py-4">
          <input
            type="checkbox"
            checked={selected.includes(data.id)}
            onChange={() => toggleSelect(data.id)}
            className="w-4 h-4"
          />
        </td>
      )}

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

      <td className="px-5 py-4 text-sm text-gray-600">
        {data.description}
      </td>

      <td className="px-5 py-4">
        {!selectMode &&
        <div className="flex gap-2 transition">
          <a href={`/services/${data.pdf_file}`} target="_blank">
            <ActionBtn icon={<Eye className="w-4 h-4" />} />
          </a>
          <ActionBtn icon={<Pencil className="w-4 h-4" />} onClick={() => editInfo(data)} />
          <ActionBtn icon={<Trash2 className="w-4 h-4" />} onClick={handleDelete} danger />
        </div>}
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

export default ServiceList;