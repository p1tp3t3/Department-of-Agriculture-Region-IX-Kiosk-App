const TextArea = ({
  label = "",
  plc,
  name,
  err = null,
  val = null,
  onChange,
  variant = "light", // "light" | "dark"
  rows = 4,
  required = true
}) => {
  const isDark = variant === "dark";

  return (
    <div className="grid gap-2">
      {label && (
        <label
          className={`text-sm mb-1 ${
            isDark ? "text-gray-200" : "text-gray-700"
          }`}
        >
          {label}
        </label>
      )}

      <textarea
        rows={rows}
        placeholder={plc}
        name={name}
        value={val}
        onChange={onChange}
        required={required}
        className={`
          w-full px-4 py-3 rounded-lg
          text-sm resize-none
          transition
          outline-none
          focus:outline-none
          focus:ring-2
          focus:ring-green-500
          focus:border-green-500
          ${
            isDark
              ? "bg-neutral-900 text-white border border-neutral-700 placeholder-gray-400"
              : "bg-white text-gray-900 border border-gray-300 placeholder-gray-400"
          }
        `}
      />

      {err && (
        <div className="text-red-500 text-sm font-medium">
          {err}
        </div>
      )}
    </div>
  );
};

export default TextArea;
