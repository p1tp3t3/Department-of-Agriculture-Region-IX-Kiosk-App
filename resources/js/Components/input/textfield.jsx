import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const TextField = ({
  label = "",
  type = "text",
  plc,
  name,
  err = null,
  val = null,
  onChange,
  variant = "light", // "light" | "dark"
  required = true
}) => {
  const isDark = variant === "dark";
  const [showPassword, setShowPassword] = useState(false);

  // Determine input type dynamically for password toggle
  const inputType = type === "password" ? (showPassword ? "text" : "password") : type;

  return (
    <div className="grid gap-2 relative">
      {label && (
        <label
          className={`text-sm mb-1 ${isDark ? "text-gray-200" : "text-gray-700"}`}
        >
          {label}
        </label>
      )}

      <div className="relative w-full">
        <input
          type={inputType}
          required
          placeholder={plc}
          name={name}
          value={val}
          onChange={onChange}
          required={required}
          className={`
            w-full px-4 py-3 rounded-lg
            text-sm
            transition
            outline-none
            focus:outline-none
            focus:ring-2
            ${isDark
              ? "bg-white focus:ring-yellow-500 focus:border-yellow-500 text-black border border-neutral-700 placeholder-gray-400"
              : "bg-white focus:ring-green-500 focus:border-green-500 text-gray-900 border border-gray-300 placeholder-gray-400"
            }
          `}
        />

        {/* Show/hide password toggle */}
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        )}
      </div>

      {err && (
        <div className="text-red-500 text-sm font-medium">
          {err}
        </div>
      )}
    </div>
  );
};

export default TextField;
