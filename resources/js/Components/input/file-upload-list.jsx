import { useEffect, useState } from "react";
import { Upload, Trash2, Plus } from "lucide-react";

const FileUploadList = ({
  label = "Attachments (Optional)",
  onChange,
  required = true,
  addLabelBtn = "Add Row",
  placeholder = "File Label",
  uploadLabelBtn = "Upload File",
  includeLabelField = true,
  valList = [
    {
      id: Date.now() + Math.random(),
      label: "",
      file: null,
    },
  ],
}) => {
  const createRow = () => ({
    id: Date.now() + Math.random(),
    label: "",
    file: null,
    inputKey: Date.now() + Math.random(),
  });

  const normalizeList = (items) => {
    if (!Array.isArray(items) || items.length === 0) {
      return [createRow()];
    }

    return items.map((item) => ({
      id: item.id ?? Date.now() + Math.random(),
      label: item.label ?? "",
      file: item.file ?? null,
      inputKey: item.inputKey ?? Date.now() + Math.random(),
    }));
  };

  const [list, setList] = useState(normalizeList(valList));

  useEffect(() => {
    setList(normalizeList(valList));
  }, [valList]);

  const emitChange = (newList) => {
    setList(newList);

    onChange?.(
      newList.map(({ id, label, file, inputKey }) => ({
        id,
        label,
        file,
        inputKey,
      }))
    );
  };

  const addRow = () => {
    emitChange([...list, createRow()]);
  };

  const removeRow = (id) => {
    if (list.length === 1) {
      emitChange([createRow()]);
      return;
    }

    emitChange(list.filter((item) => item.id !== id));
  };

  const updateField = (id, field, value) => {
    emitChange(
      list.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]: value,
              ...(field === "file"
                ? { inputKey: Date.now() + Math.random() }
                : {}),
            }
          : item
      )
    );
  };

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-gray-700">{label}</h3>

      <button
        type="button"
        onClick={addRow}
        className="inline-flex items-center gap-2 text-sm font-medium text-green-600 hover:text-green-700 transition"
      >
        <Plus className="w-4 h-4" />
        {addLabelBtn}
      </button>

      <div
        className={`space-y-3 ${
          list.length > 2 ? "overflow-y-auto h-[9rem] pr-1" : ""
        }`}
      >
        {list.map((item) => (
          <div
            key={item.id}
            className={`flex ${
              includeLabelField ? "items-center" : "items-start"
            } gap-3`}
          >
            {includeLabelField && (
              <input
                type="text"
                placeholder={placeholder}
                value={item.label}
                required={required}
                onChange={(e) => updateField(item.id, "label", e.target.value)}
                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            )}

            <div className={includeLabelField ? "" : "flex-1"}>
              <label className="cursor-pointer block">
                <input
                  key={item.inputKey}
                  type="file"
                  hidden
                  required={required}
                  onChange={(e) =>
                    updateField(item.id, "file", e.target.files?.[0] || null)
                  }
                />
                <div
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-sm transition ${
                    includeLabelField ? "" : "w-full justify-center"
                  }`}
                >
                  <Upload className="w-4 h-4" />
                  {item.file ? "Change File" : uploadLabelBtn}
                </div>
              </label>

              {item.file && (
                <span className="block mt-1 text-xs text-gray-500 truncate max-w-full">
                  {item.file.name}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => removeRow(item.id)}
              className="p-2 text-red-500 hover:bg-red-50 rounded-md disabled:opacity-40"
              disabled={list.length === 1}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FileUploadList;