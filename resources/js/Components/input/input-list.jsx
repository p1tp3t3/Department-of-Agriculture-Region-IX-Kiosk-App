import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import DropDownField from "./dropdown";

const InputList = ({
  label = '',
  values = [],
  placeholder = ["Enter value", "Enter value"],
  name,
  onValuesChange,
  enableResetter = false,
  addBtnLabel = "Add Item",
  mode = "single", // "single" | "double | triple | four | five"
  fieldType = [],
  required = true,
  dropdownOptions = [],
  max = 'infinite'
}) => {

  const normalizeAtt = (v) => {
    switch(mode) {
      case 'double':
        return { first: v?.first, second: v?.second }
      case 'triple':
        return { first: v?.first, second: v?.second, third: v?.third }
      case 'four':
        return { first: v?.first, second: v?.second, third: v?.third, fourth: v?.fourth }
      case 'five':
        return { first: v?.first, second: v?.second, third: v?.third, fourth: v?.fourth, fifth: v?.fifth }
    }
  }

  const emptyValue = normalizeAtt();

  const [inputs, setInputs] = useState([emptyValue]);

  /* Initialize from props */
  useEffect(() => {
  if (!Array.isArray(values)) return;

  

  const normalized = values.length
    ? values.map(v =>
        normalizeAtt(v)
      )
    : [emptyValue];

    setInputs(prev => {
      const prevStr = JSON.stringify(prev);
      const newStr = JSON.stringify(normalized);

      if (prevStr !== newStr) {
        return normalized;
      }

      return prev;
    });

  }, [values, mode]);

  /* Change handler */
  const handleChange = (index, key, value) => {
    setInputs(prev => {
      const updated = [...prev];

      if (mode !== 'single') {
        updated[index] = { ...updated[index], [key]: value };
      } else {
        updated[index] = value;
      }

      onValuesChange?.(updated);
      return updated;
    });
  };

  const addInput = () => {
    if((max == null)) return
    if((inputs.length >= max && max != 'infinite')) return

    setInputs(prev => [...prev, emptyValue]);
  };

  const removeInput = (index) => {
    setInputs(prev => {
      if (prev.length === 1) return prev;
      const updated = prev.filter((_, i) => i !== index);
      onValuesChange?.(updated);
      return updated;
    });
  };

  const resetInput = () => {
    setInputs(
      Array.isArray(values) && values.length
        ? values
        : [emptyValue]
    );
  };

  const fieldNumber = (index, val) => {
    switch(mode) {
      case 'double':
        return (
          <div className="grid w-full gap-1">
            <Field
              type={fieldType[0]}
              required={required}
              value={val.first}
              name={`${name}[${index}][first]`}
              placeholder={`${placeholder[0]}`}
              onChange={(e) =>
                handleChange(index, "first", e.target.value)
              }
              list={dropdownOptions}
            />
            <Field
              type={fieldType[1]}
              required={required}
              value={val.second}
              name={`${name}[${index}][second]`}
              placeholder={`${placeholder[1]}`}
              onChange={(e) =>
                handleChange(index, "second", e.target.value)
              }
              list={dropdownOptions}
            />
          </div>
        )
      case 'triple':
        return (
          <div className="grid w-full gap-1">
            <Field
              type={fieldType[0]}
              required={required}
              value={val.first}
              name={`${name}[${index}][first]`}
              placeholder={`${placeholder[0]}`}
              onChange={(e) =>
                handleChange(index, "first", e.target.value)
              }
              list={dropdownOptions}
            />
            <Field
              type={fieldType[1]}
              required={required}
              value={val.second}
              name={`${name}[${index}][second]`}
              placeholder={`${placeholder[1]}`}
              onChange={(e) =>
                handleChange(index, "second", e.target.value)
              }
              list={dropdownOptions}
            />
            <Field
              type={fieldType[2]}
              required={required}
              value={val.third}
              name={`${name}[${index}][third]`}
              placeholder={`${placeholder[2]}`}
              onChange={(e) =>
                handleChange(index, "third", e.target.value)
              }
              list={dropdownOptions}
            />
          </div>
        )
      case 'four':
        return (
          <div className="grid w-full gap-1">
            <Field
              type={fieldType[0]}
              required={required}
              value={val.first}
              name={`${name}[${index}][first]`}
              placeholder={`${placeholder[0]}`}
              onChange={(e) =>
                handleChange(index, "first", e.target.value)
              }
              list={dropdownOptions}
            />
            <Field
              type={fieldType[1]}
              required={required}
              value={val.second}
              name={`${name}[${index}][second]`}
              placeholder={`${placeholder[1]}`}
              onChange={(e) =>
                handleChange(index, "second", e.target.value)
              }
              list={dropdownOptions}
            />
            <Field
              type={fieldType[2]}
              required={required}
              value={val.third}
              name={`${name}[${index}][third]`}
              placeholder={`${placeholder[2]}`}
              onChange={(e) =>
                handleChange(index, "third", e.target.value)
              }
              list={dropdownOptions}
            />
            <Field
              type={fieldType[3]}
              required={required}
              value={val.fourth}
              name={`${name}[${index}][fourth]`}
              placeholder={`${placeholder[3]}`}
              onChange={(e) =>
                handleChange(index, "fourth", e.target.value)
              }
              list={dropdownOptions}
            />
          </div>
        )
      case 'five':
        return (
          <div className="grid w-full gap-1">
            <Field
              type={fieldType[0]}
              required={required}
              value={val.first}
              name={`${name}[${index}][first]`}
              placeholder={`${placeholder[0]}`}
              onChange={(e) =>
                handleChange(index, "first", e.target.value)
              }
              list={dropdownOptions}
            />
            <Field
              type={fieldType[1]}
              required={required}
              value={val.second}
              name={`${name}[${index}][second]`}
              placeholder={`${placeholder[1]}`}
              onChange={(e) =>
                handleChange(index, "second", e.target.value)
              }
              list={dropdownOptions}
            />
            <Field
              type={fieldType[2]}
              required={required}
              value={val.third}
              name={`${name}[${index}][third]`}
              placeholder={`${placeholder[2]}`}
              onChange={(e) =>
                handleChange(index, "third", e.target.value)
              }
              list={dropdownOptions}
            />
            <Field
              type={fieldType[3]}
              required={required}
              value={val.fourth}
              name={`${name}[${index}][fourth]`}
              placeholder={`${placeholder[3]}`}
              onChange={(e) =>
                handleChange(index, "fourth", e.target.value)
              }
              list={dropdownOptions}
            />
            <Field
              type={fieldType[4]}
              required={required}
              value={val.fifth}
              name={`${name}[${index}][fifth]`}
              placeholder={`${placeholder[4]}`}
              onChange={(e) =>
                handleChange(index, "fifth", e.target.value)
              }
              list={dropdownOptions}
            />
          </div>
        )
      default:
        return (
          <Field
            type={fieldType}
            required={required}
            value={val}
            name={`${name}[${index}]`}
            placeholder={`${placeholder[0]} ${index + 1}`}
            onChange={(e) =>
              handleChange(index, null, e.target.value)
            }
            list={dropdownOptions}
          />
        )
    }
  }

  return (
    <div className="grid gap-3 w-full">
      <h3 className="text-sm font-medium text-gray-700">{label}</h3>
      {/* Buttons */}
      <div className="grid gap-2">
        {/* Add Row */}
        <div>
          <button
            type="button"
            onClick={addInput}
            className="
              inline-flex items-center gap-2
              text-sm font-medium
              text-green-600
              hover:text-green-700
              transition
            "
          >
            <Plus className="w-4 h-4" /> {addBtnLabel}
          </button>
        </div>

        {enableResetter && (
          <button
            type="button"
            onClick={resetInput}
            className="
            inline-flex items-center gap-2
            text-sm font-medium
            text-green-600
            hover:text-green-700
            transition
          "
          >
            Reset Original Items
          </button>
        )}
      </div>

      {/* Inputs */}
      <div
        className={`grid gap-3 w-full overflow-y-auto ${
          (inputs.length > 3 ? (mode == 'double' ? "h-[20rem]" : (mode == 'triple' ? 'h-[26rem]' : "h-[14rem]")) : "")
        }`}
      >
        {inputs.map((val, index) => (
          <div key={index} className="flex gap-2 w-full border-b pb-2">
            {fieldNumber(index, val)}
            <div>
              <button
                type="button"
                onClick={() => removeInput(index)}
                disabled={inputs.length === 1}
                className="p-2 text-red-500 hover:bg-red-50 rounded-md disabled:opacity-40"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


const Field = ({ type, name, required, value, placeholder, onChange, list = [] }) => {
  switch(type) {
    case 'textarea':
      return <textarea 
                required={required}
                value={value}
                name={name}
                placeholder={placeholder}
                onChange={onChange}
                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md
                           focus:ring-2 focus:ring-green-500 focus:border-green-500">
                  {value}
              </textarea>
    case 'dropdown':
      return <DropDownField
                def={placeholder}
                list={list}
                val={value}
                name={name}
                onChange={onChange}
                required={required}
             />
    default:
      return <input
              type="text"
              required={required}
              value={value}
              name={name}
              placeholder={placeholder}
              onChange={onChange}
              className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md
                focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
  }
}
export default InputList;
