import { useConfirm } from "@/context-provider/confirmation-context";
import ListContext from "@/context-provider/list-context";
import { useToast } from "@/context-provider/output-toast-context";
import { APICall } from "@/helpers/api-caller";
import {
  Pencil,
  Trash2,
  Eye,
  Calendar,
  ChevronLeft,
  ChevronRight,
  CheckSquare,
  X,
} from "lucide-react";
import { useContext, useMemo, useState, useEffect } from "react";

const NewsList = ({ list = [] }) => {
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
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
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
      title: "Delete Selected News",
      message: `${selected.length} selected news item(s) will be deleted permanently. Are you sure?`,
      onProceed: ({ done, setLoading }) => {
        setLoading(true);
        new APICall({
          link: "/news/delete/bulk",
          method: "POST",
          data: { ids: selected },
          setter: (e) => setter(e.list),
          onSuccess: () => {
            showToast("Selected News Have Been Deleted Successfully", "success");
            setSelected([]);
            setSelectMode(false);
            setLoading(false);
            done();
          },
          onError: () => {
            showToast("There Was An Error While Deleting Selected News", "error");
            setLoading(false);
            done();
          },
        }).fetch();
      },
    });
  };

  return (
    <div className="grid gap-4">
      {list.length > 0 && (
        <div className="flex items-center justify-end pt-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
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
                  type="button"
                  onClick={toggleSelectAll}
                  className="px-3 py-2 rounded-md border border-gray-200 text-sm text-gray-700 hover:bg-gray-100 transition"
                >
                  {isAllPageSelected ? "Unselect Page" : "Select Page"}
                </button>

                <button
                  type="button"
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

      {list.length ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginatedList.map((news, idx) => (
            <Card
              key={idx}
              data={news}
              selectMode={selectMode}
              selected={selected}
              toggleSelect={toggleSelect}
            />
          ))}
        </div>
      ) : (
        <div className="text-sm text-gray-500 text-center py-6">
          No news available
        </div>
      )}

      {list.length > 0 && (
        <div className="flex items-center justify-between pt-3">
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
              className="p-2 rounded-md border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-50"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => goToPage(page)}
                className={`px-3 py-1.5 rounded-md text-sm border transition ${
                  currentPage === page
                    ? "bg-gray-800 text-white border-gray-800"
                    : "border-gray-200 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 rounded-md border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-50"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const Card = ({ data, selectMode, selected, toggleSelect }) => {
  const { showConfirm } = useConfirm(),
    { showToast } = useToast(),
    { setter, editInfo } = useContext(ListContext);

  const handleDelete = () => {
    showConfirm({
      title: `Delete ${data.title}`,
      message: "This news will be deleted permanently. Are you sure?",
      onProceed: ({ done, setLoading }) => {
        setLoading(true);
        new APICall({
          link: "/news/delete",
          method: "POST",
          data: { id: data.id },
          setter: (e) => setter(e.list),
          onSuccess: () => {
            showToast("Selected News Has Been Deleted Successfully", "success");
            setLoading(false);
            done();
          },
          onError: () => {
            showToast("There Was An Error While Deleting Selected News", "error");
            setLoading(false);
            done();
          },
        }).fetch();
      },
    });
  };

  return (
    <div className="bg-white border overflow-hidden border-gray-200 rounded-md relative">
      {selectMode && (
        <div className="absolute top-3 left-3 z-10">
          <input
            type="checkbox"
            checked={selected.includes(data.id)}
            onChange={() => toggleSelect(data.id)}
            className="w-4 h-4"
          />
        </div>
      )}

      <div className="w-full h-[15rem] overflow-hidden">
        <img src={`/images/news/${data.picture}`} alt="" className="w-full object-cover" />
      </div>

      <div className="px-5 py-3">
        <div className="space-y-1">
          <h3 className="font-semibold text-gray-800">
            {data.title}
          </h3>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar className="w-4 h-4" />
            <span>{data.created_at}</span>
          </div>
        </div>

        {data.short_description && (
          <p className="text-sm text-gray-600 mt-2 line-clamp-3">
            {data.short_description}
          </p>
        )}

        {!selectMode &&
        <div className="flex justify-end gap-2 mt-4">
          <ActionBtn onClick={() => window.open(data.url)} icon={<Eye className="w-4 h-4" />} />
          <ActionBtn icon={<Pencil className="w-4 h-4" />} onClick={() => editInfo(data)} />
          <ActionBtn onClick={handleDelete} icon={<Trash2 className="w-4 h-4" />} danger />
        </div>}
      </div>
    </div>
  );
};

const ActionBtn = ({ icon, danger = false, onClick }) => {
  return (
    <button
      className={`p-2 rounded-lg border transition ${
        danger
          ? "border-red-200 text-red-600 hover:bg-red-50"
          : "border-gray-200 text-gray-600 hover:bg-gray-100"
      }`}
      onClick={onClick}
    >
      {icon}
    </button>
  );
};

export default NewsList;