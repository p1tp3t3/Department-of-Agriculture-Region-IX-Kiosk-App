const NormalLoader = ({ size = 24, color = "border-green-600" }) => {
  return (
    <div className="w-full h-full grid place-items-center">
        <div
            className={`
                inline-block
                animate-spin
                rounded-full
                border-[0.35rem]
                border-gray-200
                ${color}
                border-t-transparent
            `}
            style={{
                width: `${size}rem`,
                height: `${size}rem`,
            }}
        />
    </div>
  );
};

export default NormalLoader;
