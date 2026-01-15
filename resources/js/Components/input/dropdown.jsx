const DropDownField = ({
  list = [],
  def = "Select an option",
  name,
  val,
  onChange,
  disabled = false,
  className = "",
}) => {

  const objConvert = () => {
      return list.map(e => {
          const [value = null, label = null] = Object.values(e) || []
          return { value, label }
      })
  }

  return (
    <div className="w-full h-full">
      <select
        name={name}
        value={val}
        onChange={onChange}
        disabled={disabled}
        className={`
          w-full
          text-sm 
          h-full
          bg-white
          border border-gray-300
          rounded-lg
          text-gray-700
          focus:outline-none
          focus:ring-2 focus:ring-green-500
          focus:border-green-500
          disabled:bg-gray-100
          disabled:cursor-not-allowed
          ${className}
        `}
      >
        <option value="">{def}</option>

        {objConvert().map((item, index) => (
          <option key={index} value={item.value ?? item}>
            {item.label ?? item}
          </option>
        ))}
      </select>
    </div>
  );
};

export default DropDownField;
