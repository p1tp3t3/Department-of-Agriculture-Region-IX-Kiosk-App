const NormalBtn = ({ children, onClick }) => {
    return (
        <button 
            type="button" 
            onClick={onClick}
            className="bg-green-600 flex items-center gap-1 hover:bg-green-700 transition-all px-5 py-3 rounded-md text-white">
            {children}
        </button>
    )
    
}

export default NormalBtn