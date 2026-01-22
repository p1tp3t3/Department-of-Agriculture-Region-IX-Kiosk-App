const RadioButton = ({
    list,
    label,
    name = 'name',
    id,
    val,
    onChange,
    error,
    flex = false,
    variant = "light",
}) => {
    const objConvert = () => {
        return list.map(e => {
            const [value = null, label = null] = Object.values(e) || []
            return { value, label }
        })
    }
    const isDark = variant === "dark";
    return (
        <div className="text-[0.9em]">
            <div>
                <label htmlFor="">{label}</label>
            </div>
            <div className={`${(flex) ? 'flex gap-2 items-center flex-wrap' : ''}`}>
                {objConvert().map((e, i) =>     
                <div className={`flex gap-2 items-center`} key={i}>
                    <input 
                        type="radio" 
                        onChange={onChange} 
                        value={e.value} 
                        name={name} 
                        id={`${id}${i}`} 
                        className={`
                            outline-none
                            focus:outline-none
                            focus:ring-2
                            ${isDark
                            ? "bg-white focus:ring-yellow-500 focus:border-yellow-500 text-black border border-neutral-700 placeholder-gray-400"
                            : "bg-white focus:ring-green-500 focus:border-green-500 text-green-500 border border-gray-300 placeholder-gray-400"
                            }
                        `}
                        checked={val === e.value}
                    />
                    <label htmlFor={`${id}${i}`}>{e.label}</label>
                </div>)}
            </div>
            <div className="text-[#d12323] text-[12px] flex items-center gap-2">
                <div className="transition-[0.2s] font-[1000]">
                    {error}
                </div>
            </div>
        </div>
    )
}
export default RadioButton