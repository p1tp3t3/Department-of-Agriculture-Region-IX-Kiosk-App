import { Loader2 } from "lucide-react";

const VARIANTS = {
  yellow: "bg-yellow-500 hover:bg-yellow-600 text-white",
  green: "bg-green-600 hover:bg-green-700 text-white",
  red: "bg-red-600 hover:bg-red-700 text-white",
  gray: "bg-gray-600 hover:bg-gray-700 text-white",
  dark: "bg-neutral-900 hover:bg-neutral-800 text-white",
  outline:
    "bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-100",
};

const LoaderBtn = ({
  label,
  type = "submit",
  load = false,
  variant = "yellow",
  className = "",
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={load}
      aria-busy={load}
      aria-disabled={load}
      className={`
        inline-flex items-center justify-center gap-2
        px-4 py-2 rounded-md
        font-medium
        transition-all duration-200
        disabled:opacity-60 disabled:cursor-not-allowed
        ${VARIANTS[variant] || VARIANTS.yellow}
        ${className}
      `}
      {...props}
    >
      {load && <Loader2 className="w-4 h-4 animate-spin" />}
      <span>{load ? "Please wait..." : label}</span>
    </button>
  );
};

export default LoaderBtn;
