import { useContext, useEffect, useMemo, useState } from "react";
import {
  Send,
  Mail,
  Trash2,
  CheckSquare,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { APICall } from "@/helpers/api-caller";
import ListContext from "@/context-provider/list-context";
import { useToast } from "@/context-provider/output-toast-context";
import FileUploadList from "@/Components/input/file-upload-list";
import { useConfirm } from "@/context-provider/confirmation-context";

const MessageList = ({ list = [], type = "new" }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState([]);
  const itemsPerPage = 10;

  const { setter } = useContext(ListContext);
  const { showToast } = useToast();
  const { showConfirm } = useConfirm();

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
      title: "Delete Selected Messages",
      message: `${selected.length} selected message(s) will be deleted. Are you sure?`,
      onProceed: ({ done, setLoading }) => {
        setLoading(true);
        new APICall({
          link: "/messages/delete/bulk",
          method: "POST",
          data: { ids: selected, type: type },
          setter: (e) => setter(e.list),
          onSuccess: () => {
            showToast("Selected Messages Have Been Deleted Successfully", "success");
            setSelected([]);
            setSelectMode(false);
            setLoading(false);
            done();
          },
          onError: () => {
            showToast("There Was An Error While Deleting Selected Messages", "error");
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
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-2">
          <div className="flex flex-wrap items-center gap-2">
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

      {list.length === 0 ? (
        <div className="text-center text-gray-500 py-10">
          No messages yet
        </div>
      ) : (
        paginatedList.map((item, i) => (
          <Row
            key={i}
            data={item}
            type={type}
            selectMode={selectMode}
            selected={selected}
            toggleSelect={toggleSelect}
          />
        ))
      )}

      {list.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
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

          <div className="flex flex-wrap items-center gap-2">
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

const Row = ({ data, type, selectMode, selected, toggleSelect }) => {
  const createRow = () => ({
    id: Date.now() + Math.random(),
    label: "",
    file: null,
  });

  const [reply, setReply] = useState("");
  const [files, setFiles] = useState([createRow()]);
  const [sending, setSending] = useState(false);

  const { setter } = useContext(ListContext);
  const { showToast } = useToast();
  const { showConfirm } = useConfirm();

  const sendReply = () => {
    if (reply === "") return;
    if (sending) return;

    const form = new FormData();
    form.append("id", data.id);
    form.append("name", data.name);
    form.append("email", data.email);
    form.append("reply", reply);
    form.append("type", type);

    files.forEach((item, index) => {
      if (item.file) {
        form.append(`file_list[${index}]`, item.file);

        if (item.label) {
          form.append(`file_labels[${index}]`, item.label);
        }
      }
    });

    setSending(true);

    new APICall({
      link: "/messages/reply",
      method: "POST",
      data: form,
      setter: (e) => setter(e.list),
      onSuccess: () => {
        showToast(
          "Your Reply Has Been Sent Successfully To The Client Via Email",
          "success"
        );
        setReply("");
        setFiles([createRow()]);
        setSending(false);
      },
      onError: () => {
        showToast(
          "There Was An Error While Sending Your Reply To The Client",
          "error"
        );
        setSending(false);
      },
    }).fetch();
  };

  const handleDelete = () => {
    showConfirm({
      title: "Delete Message",
      message: `The Selected Message Will Be Deleted. Are You Sure You Want To Delete It?`,
      onProceed: ({ done, setLoading }) => {
        setLoading(true);
        new APICall({
          link: "/messages/delete",
          method: "POST",
          data: { id: data.id, type: type },
          setter: (e) => setter(e.list),
          onSuccess: () => {
            showToast("Selected Message Has Been Deleted Successfully", "success");
            setLoading(false);
            done();
          },
          onError: () => {
            showToast("There Was An Error While Deleting Selected Message", "error");
            setLoading(false);
            done();
          },
        }).fetch();
      },
    });
  };

  return (
    <div className="bg-white border rounded-xl p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
        <div className="flex items-start gap-3">
          {selectMode && (
            <div className="pt-1">
              <input
                type="checkbox"
                checked={selected.includes(data.id)}
                onChange={() => toggleSelect(data.id)}
                className="w-4 h-4"
              />
            </div>
          )}

          <div>
            <p className="font-semibold text-gray-800">{data.name}</p>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Mail className="w-4 h-4" />
              {data.email}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start sm:items-end gap-2">
          <span className="text-xs text-gray-400">{data.created_at}</span>
          {!selectMode &&
          <button
            type="button"
            onClick={handleDelete}
            className="px-3 py-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition flex items-center gap-2 text-sm"
          >
            <Trash2 className="w-4 h-4" />
          </button>}
        </div>
      </div>

      <div className="bg-gray-50 border  rounded-lg p-4 text-gray-700 text-sm mb-4 whitespace-pre-line">
        {data.message}
      </div>

      <div className="pb-4">
        <span className="text-xs text-gray-400">
          {data?.last_reply_since != null
            ? `Already Replied Since ${data?.last_reply_since}`
            : null}
        </span>
      </div>

      {data?.last_reply_since == null && !selectMode && (
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="w-full grid gap-3">
            <textarea
              rows="5"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Write your reply..."
              className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />

            <FileUploadList
              label="Attachments (Optional)"
              addLabelBtn="Add File"
              uploadLabelBtn="Upload File"
              placeholder="File Label"
              includeLabelField={false}
              required={false}
              onChange={setFiles}
              valList={files}
            />
          </div>

          <div className="flex justify-end lg:block">
            <button
              type="button"
              onClick={sendReply}
              disabled={reply === ""}
              className="px-4 py-2 bg-green-600 text-white rounded-lg flex items-center gap-2 hover:bg-green-700 transition disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              {sending ? "Sending..." : "Reply"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageList;