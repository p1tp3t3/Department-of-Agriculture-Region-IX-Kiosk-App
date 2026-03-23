import logo from '@/images/logo.png'
import logo2 from '@/images/Bagong_Pilipinas_logo.png'
import { Menu } from "lucide-react"

const Header = ({ onMenuClick }) => {
    return (
        <header className="w-full bg-green-700 py-2 px-3 sm:px-5 sticky top-0 z-40 text-white italic shadow-sm">
            <div className="flex items-center justify-between w-full lg:w-[70%] mx-auto gap-3">
                
                {/* Left */}
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={onMenuClick}
                        className="lg:hidden p-2 rounded-md hover:bg-white/10"
                    >
                        <Menu className="w-6 h-6" />
                    </button>

                    <img src={logo} alt="" className="w-[2.8rem] h-[2.8rem] sm:w-[4rem] sm:h-[4rem]" />
                </div>

                {/* Center */}
                <div className="text-center leading-tight flex-1 min-w-0">
                    <h1 className="font-bold text-[1rem] sm:text-[1.5rem] lg:text-[2em] truncate">
                        Department of Agriculture
                    </h1>
                    <p className="text-[0.7rem] sm:text-[0.9rem] lg:text-[1em] text-center">
                        Zamboanga City - Region IX
                    </p>
                </div>

                {/* Right */}
                <img src={logo2} alt="" className="w-[2.8rem] h-[2.8rem] sm:w-[4rem] sm:h-[4rem]" />
            </div>
        </header>
    )
}

export default Header