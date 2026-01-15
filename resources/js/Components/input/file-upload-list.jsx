import { useState } from "react";
import { Upload, Trash2, Plus } from "lucide-react";

const FileUploadList = ({ 
  label = "Attachments (Optional)", 
  onChange, 
  required = true, 
  addLabelBtn,
  placeholder,
  uploadLabelBtn,
  includeLabelField = true
}) => {
  const [list, setList] = useState([
    { id: Date.now(), label: "", file: null },
  ]);

  const emitChange = (newList) => {
    setList(newList);

    // emit only valid attachments
    onChange?.(
      newList
        .filter(item => item.label || item.file)
        .map(({ label, file }) => ({ label, file }))
    );
  };

  const addRow = () => {
    emitChange([
      ...list,
      { id: Date.now() + Math.random(), label: "", file: null },
    ]);
  };

  const removeRow = (id) => {
    if (list.length === 1) return;
    emitChange(list.filter(item => item.id !== id));
  };

  const updateField = (id, field, value) => {
    emitChange(
      list.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  return (
    <div className="space-y-4">
      {/* Title */}
      <h3 className="text-sm font-medium text-gray-700">{label}</h3>

      {/* Add Row */}
      <button
        type="button"
        onClick={addRow}
        className="inline-flex items-center gap-2 text-sm font-medium text-green-600 hover:text-green-700 transition"
      >
        <Plus className="w-4 h-4" />
        {addLabelBtn}
      </button>

      {/* Rows */}
      <div
        className={`space-y-3 ${
          list.length > 2 ? "overflow-y-auto h-[9rem] pr-1" : ""
        }`}
      >
        {list.map(item => (
          <div key={item.id} className="flex items-center gap-3">
            {/* Label */}
            {includeLabelField &&
            <input
              type="text"
              placeholder={placeholder}
              value={item.label}
              required={required}
              onChange={e =>
                updateField(item.id, "label", e.target.value)
              }
              className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md
                focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />}

            {/* File */}
            <label className={"cursor-pointer" + (!includeLabelField ? " w-full" : "")}>
              <input
                type="file"
                hidden
                required={required}
                onChange={e =>
                  updateField(
                    item.id,
                    "file",
                    e.target.files?.[0] || null
                  )
                }
              />
              <div className={"inline-flex items-center gap-2 px-3 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-sm transition" + (!includeLabelField ? " w-full" : "")}>
                <Upload className="w-4 h-4" />
                {item.file ? "Change" : uploadLabelBtn}
              </div>
            </label>

            {/* Filename */}
            {item.file && (
              <span className="text-xs text-gray-500 truncate max-w-[120px]">
                {item.file.name}
              </span>
            )}

            {/* Remove */}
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
