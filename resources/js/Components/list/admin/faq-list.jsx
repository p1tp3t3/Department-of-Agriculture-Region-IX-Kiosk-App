import { useContext, useMemo, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  CheckSquare,
  X,
} from "lucide-react";
import QRCode from "../../other/qr-code";
import { APICall } from "@/helpers/api-caller";
import { useConfirm } from "@/context-provider/confirmation-context";
import { useToast } from "@/context-provider/output-toast-context";
import ListContext from "@/context-provider/list-context";

const FAQList = ({ list = [] }) => {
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
      title: "Delete Selected Questions",
      message: `${selected.length} selected question(s) will be deleted. Are you sure?`,
      onProceed: ({ done, setLoading }) => {
        setLoading(true);
        new APICall({
          link: "/faqs/delete/bulk",
          method: "POST",
          data: { ids: selected },
          setter: (e) => setter(e.list),
          onSuccess: () => {
            showToast("Selected Questions Have Been Deleted Successfully", "success");
            setSelected([]);
            setSelectMode(false);
            setLoading(false);
            done();
          },
          onError: () => {
            showToast("There Was An Error While Deleting Selected Questions", "error");
            setLoading(false);
            done();
          },
        }).fetch();
      },
    });
  };

  return (
    <div className="space-y-3">
      {list.length > 0 && (
        <div className="flex items-center justify-end pb-1">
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

      {paginatedList.length ? (
        paginatedList.map((item, index) => (
          <Row
            key={index}
            data={item}
            i={(currentPage - 1) * itemsPerPage + index + 1}
            selectMode={selectMode}
            selected={selected}
            toggleSelect={toggleSelect}
          />
        ))
      ) : (
        <div className="border border-gray-200 rounded-xl bg-white overflow-hidden px-5 py-8 text-center text-sm text-gray-500">
          No FAQs found
        </div>
      )}

      {list.length > 0 && (
        <div className="flex items-center justify-between pt-2">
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
  const [open, setOpen] = useState(false);

  const { showConfirm } = useConfirm();
  const { showToast } = useToast();
  const { setter, editInfo } = useContext(ListContext);

  const handleDelete = () => {
    showConfirm({
      title: "Delete Question",
      message: `The Selected Question Will Be Deleted. Are You Sure You Want To Delete It?`,
      onProceed: ({ done, setLoading }) => {
        setLoading(true);
        new APICall({
          link: "/faqs/delete",
          method: "POST",
          data: { id: data.id },
          setter: (e) => setter(e.list),
          onSuccess: () => {
            showToast(`Selected Question Has Been Deleted Successfully`, "success");
            setLoading(false);
            done();
          },
          onError: () => {
            showToast("There Was An Error While Deleting Selected Question", "error");
            setLoading(false);
            done();
          },
        }).fetch();
      },
    });
  };

  return (
    <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
      <div
        onClick={() => setOpen(!open)}
        className="
          flex items-center justify-between
          px-5 py-3
          cursor-pointer
          hover:bg-gray-50
          transition
        "
      >
        <div className="flex items-center gap-3">
          {selectMode && (
            <div onClick={(e) => e.stopPropagation()}>
              <input
                type="checkbox"
                checked={selected.includes(data.id)}
                onChange={() => toggleSelect(data.id)}
                className="w-4 h-4"
              />
            </div>
          )}

          <ChevronDown
            className={`w-5 h-5 transition-transform ${
              open ? "rotate-180 text-green-600" : "text-gray-400"
            }`}
          />

          <div>
            <div>
              <span className="font-medium text-gray-800">
                {i}. {data.question}
              </span>
              <div>
                <span className="text-sm mt-1 bg-green-400 text-white px-3 py-1 rounded-full">
                  {data.category_title_case}
                </span>
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Since {data.created_at}
            </div>
          </div>
        </div>

        {!selectMode &&
        <div
          className="flex items-center gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <button className="p-1.5 rounded-md hover:bg-blue-50 text-blue-600">
            <Pencil onClick={() => editInfo(data)} className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            className="p-1.5 rounded-md hover:bg-red-50 text-red-600"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>}
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 py-4 space-y-4">
              <p className="text-sm text-gray-600 leading-relaxed">
                {data.answer}
              </p>

              {data.url?.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                  {data.url.map((u, idx) => (
                    <div
                      key={idx}
                      className="
                        flex flex-col items-center
                        p-3 rounded-lg
                        border border-gray-200
                        bg-gray-50
                      "
                    >
                      <QRCode data={u.url} />
                      <span className="mt-2 text-xs text-gray-600 text-center text-[1.1em]">
                        {u.name}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const faqs = [
  {
    question: "How do I create an account?",
    answer:
      "Click the register button on the homepage and fill in the required information to create your account.",
    qrcodes: [
      {
        label: "Scan to register",
        image: "https://hexdocs.pm/qr_code/2.2.1/docs/qrcode.svg",
      },
    ],
  },
  {
    question: "How can I access services online?",
    answer:
      "You can access available services through the Services page once you are logged in.",
    qrcodes: [
      {
        label: "Scan to view services",
        image: "https://hexdocs.pm/qr_code/2.2.1/docs/qrcode.svg",
      },
      {
        label: "Mobile services access",
        image: "https://hexdocs.pm/qr_code/2.2.1/docs/qrcode.svg",
      },
    ],
  },
  {
    question: "Where can I find department information?",
    answer:
      "All department details are listed under the Departments section, including contact information and services offered.",
    qrcodes: [
      {
        label: "Scan for departments",
        image: "https://hexdocs.pm/qr_code/2.2.1/docs/qrcode.svg",
      },
    ],
  },
  {
    question: "Can I update my profile information?",
    answer:
      "Yes. Navigate to your profile page and update your personal information anytime.",
  },
  {
    question: "How do I stay updated with announcements?",
    answer:
      "Latest news and announcements are posted regularly on the News & Announcements page.",
    qrcodes: [
      {
        label: "Scan for announcements",
        image: "https://hexdocs.pm/qr_code/2.2.1/docs/qrcode.svg",
      },
      {
        label: "Subscribe via mobile",
        image: "https://hexdocs.pm/qr_code/2.2.1/docs/qrcode.svg",
      },
      {
        label: "Emergency updates",
        image: "https://hexdocs.pm/qr_code/2.2.1/docs/qrcode.svg",
      },
    ],
  },
];

export default FAQList;