import { useContext, useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import ListContext from "@/context-provider/list-context";
import {
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CheckSquare,
  X,
} from "lucide-react";
import { useConfirm } from "@/context-provider/confirmation-context";
import { useToast } from "@/context-provider/output-toast-context";
import { APICall } from "@/helpers/api-caller";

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
  const { setter } = useContext(ListContext);
  const { showConfirm } = useConfirm();
  const { showToast } = useToast();

  const [page, setPage] = useState(1);
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState([]);
  const pageSize = 8;

  const totalPages = Math.max(1, Math.ceil((list?.length ?? 0) / pageSize));

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
    if (!list?.length) {
      setPage(1);
      setSelected([]);
    }
  }, [list?.length, page, totalPages]);

  const pagedList = useMemo(() => {
    const start = (page - 1) * pageSize;
    return (list ?? []).slice(start, start + pageSize);
  }, [list, page]);

  const pageIds = pagedList.map((e) => e.id_number);
  const isAllPageSelected =
    pageIds.length > 0 && pageIds.every((id) => selected.includes(id));

  const toggleSelectMode = () => {
    setSelectMode((prev) => !prev);
    setSelected([]);
  };

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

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
      title: "Delete Selected Employees",
      message: `${selected.length} selected employee(s) will be deleted permanently. Are you sure?`,
      onProceed: ({ done, setLoading }) => {
        setLoading(true);
        new APICall({
          link: "/employee/delete/bulk",
          method: "POST",
          data: { ids: selected },
          setter: (e) => setter(e.list),
          onSuccess: () => {
            showToast("Selected Employees Have Been Deleted Successfully", "success");
            setSelected([]);
            setSelectMode(false);
            setLoading(false);
            done();
          },
          onError: () => {
            showToast("There Was An Error While Deleting Selected Employees", "error");
            setLoading(false);
            done();
          },
        }).fetch();
      },
    });
  };

  return (
    <div className="space-y-4">
      {/* Bulk Toolbar */}
      {(list?.length ?? 0) > 0 && (
        <div className="flex items-center justify-end gap-3 pr-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSelectMode}
              className={`px-3 py-2 rounded-lg border text-sm flex items-center gap-2 transition ${
                selectMode
                  ? "border-red-200 text-red-600 hover:bg-red-50"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {selectMode ? <X className="w-4 h-4" /> : <CheckSquare className="w-4 h-4" />}
              {selectMode ? "Cancel Selection" : "Select"}
            </button>

            {selectMode && (
              <>
                <button
                  type="button"
                  onClick={toggleSelectAll}
                  className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm text-gray-700 hover:bg-gray-50 transition"
                >
                  {isAllPageSelected ? "Unselect Page" : "Select Page"}
                </button>

                <button
                  type="button"
                  onClick={handleBulkDelete}
                  disabled={selected.length === 0}
                  className="px-3 py-2 rounded-lg border border-red-200 bg-white text-sm text-red-600 hover:bg-red-50 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Selected ({selected.length})
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <motion.div
        initial="hidden"
        animate="show"
        className="grid md:grid-cols-2 gap-4 pr-2"
      >
        {pagedList.map((e, i) => (
          <Card
            data={e}
            key={i}
            selectMode={selectMode}
            selected={selected}
            toggleSelect={toggleSelect}
          />
        ))}
      </motion.div>

      <div className="flex items-center justify-between gap-3 pr-2">
        <div className="text-sm text-gray-600">
          Showing{" "}
          <span className="font-medium text-gray-900">
            {list?.length ? (page - 1) * pageSize + 1 : 0}
          </span>{" "}
          -{" "}
          <span className="font-medium text-gray-900">
            {Math.min(page * pageSize, list?.length ?? 0)}
          </span>{" "}
          of <span className="font-medium text-gray-900">{list?.length ?? 0}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPage(1)}
            disabled={page === 1}
            className="p-2 rounded-lg border border-gray-200 bg-white text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
            title="First"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2 rounded-lg border border-gray-200 bg-white text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
            title="Previous"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm text-gray-700">
            Page <span className="font-semibold text-gray-900">{page}</span> of{" "}
            <span className="font-semibold text-gray-900">{totalPages}</span>
          </div>

          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-2 rounded-lg border border-gray-200 bg-white text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
            title="Next"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setPage(totalPages)}
            disabled={page === totalPages}
            className="p-2 rounded-lg border border-gray-200 bg-white text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
            title="Last"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const Card = ({ data, selectMode, selected, toggleSelect }) => {
  const { editInfo, setter } = useContext(ListContext);
  const { showConfirm } = useConfirm();
  const { showToast } = useToast();

  const handleDelete = () => {
    showConfirm({
      title: `Delete Employee ${data.id_number}`,
      message: "This employee will be deleted permanently. Are you sure?",
      onProceed: ({ done, setLoading }) => {
        setLoading(true);
        new APICall({
          link: "/employee/delete",
          method: "POST",
          data: { id: data.id_number },
          setter: (e) => setter(e.list),
          onSuccess: () => {
            showToast("Selected Employee Has Been Deleted Successfully", "success");
            setLoading(false);
            done();
          },
          onError: () => {
            showToast("There Was An Error While Deleting Selected Employee", "error");
            setLoading(false);
            done();
          },
        }).fetch();
      },
    });
  };

  return (
    <motion.div
      variants={cardVariants}
      className="
        p-4 rounded-xl border border-gray-100
        hover:border-green-600 hover:shadow-md
        transition-all cursor-pointer group bg-white relative
      "
    >
      {selectMode && (
        <div className="absolute top-3 left-3 z-10" onClick={(e) => e.stopPropagation()}>
          <input
            type="checkbox"
            checked={selected.includes(data.id_number)}
            onChange={() => toggleSelect(data.id_number)}
            className="w-4 h-4"
          />
        </div>
      )}

      {!selectMode &&
      <div
        className="
          absolute top-3 right-3 flex gap-2
          transition-opacity
        "
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="
            p-2 rounded-lg bg-white border border-gray-200
            text-gray-600 hover:text-green-600 hover:bg-green-50
            transition
          "
          onClick={() => editInfo(data)}
        >
          <Pencil className="w-4 h-4" />
        </button>

        <button
          className="
            p-2 rounded-lg bg-white border border-gray-200
            text-gray-600 hover:text-red-600 hover:bg-red-50
            transition
          "
          onClick={handleDelete}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>}

      <div className="flex items-start gap-4">
        <img
          src={`/images/profile-pic/${data.profile_picture}`}
          className="
            w-16 h-16 rounded-full object-cover
            border-2 border-gray-100
            group-hover:border-green-600 transition-colors
          "
        />

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-[#1B4332] group-hover:text-[#2D6A4F] transition-colors">
            {data.first_name} {data.middle_name} {data.last_name}
          </h3>
          <p className="text-sm text-gray-600 mb-2">{data.position}</p>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="px-2 py-0.5 bg-gray-100 rounded-full">
              {data.department}
            </span>
            <span>{data.id_number}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EmployeeList;