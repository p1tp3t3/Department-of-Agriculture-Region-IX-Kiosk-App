const TabBtn = ({ list = [], option, onChange }) => {

  const objConvert = () => {
      return list.map(e => {
          const [value = null, label = null, icon = null] = Object.values(e) || []
          return { value, label, icon }
      })
  }

  return (
    <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg w-fit">
      {objConvert().map((item, index) => (
        <Btn
          key={index}
          item={item}
          active={option === item.value}
          onChange={onChange}
        />
      ))}
    </div>
  );
};

const Btn = ({ item, active, onChange }) => {
  return (
    <button
      type="button"
      onClick={() => onChange(item.value)}
      className={`
        flex items-center gap-2
        px-3 py-2
        rounded-md
        text-sm font-medium
        transition-all
        ${
          active
            ? "bg-green-700 text-white shadow-sm"
            : "text-gray-500 hover:text-gray-800"
        }
      `}
    >
      {/* Icon */}
      {item.icon && <span className="w-4 h-4">{item.icon}</span>}
      {/* Label */}
      <span>{item.label}</span>
    </button>
  );
};

export default TabBtn;
