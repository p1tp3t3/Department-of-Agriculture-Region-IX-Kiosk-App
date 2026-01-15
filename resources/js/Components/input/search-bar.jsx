import { Search } from "lucide-react";
import { useState } from "react";

const SearchBar = ({
  placeholder = "Search...",
  onSearch,
  className = "",
}) => {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (!onSearch) return;
    onSearch(query.trim());
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div
      className={`
        flex items-center gap-2
        bg-white
        border border-gray-300
        rounded-lg
        px-3 py-1
        focus-within:ring-2 focus-within:ring-green-500
        ${className}
      `}
    >
      <Search className="w-4 h-4 text-gray-400" />

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="
            w-full
            bg-transparent
            border-none
            px-0
            text-sm
            text-gray-700
            placeholder-gray-400
            outline-none
            focus:outline-none
            focus:ring-0
            focus:ring-offset-0
            focus-visible:outline-none
            focus-visible:ring-0
        "
      />
    </div>
  );
};

export default SearchBar;
