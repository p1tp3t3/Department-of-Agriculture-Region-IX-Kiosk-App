import logo from '@/images/logo.png'
import logo2 from '@/images/Bagong_Pilipinas_logo.png'

const Header = () => {
    return (
        <header className="w-full bg-green-700 py-2 px-5 sticky top-0 z-40 text-white italic">
            <div className="flex justify-between items-center w-[70%] mx-auto">
                <img src={logo} alt="" className="w-[5.5rem] h-[5.5rem]" />
                <div>
                    <h1 className="font-bold text-[2.5em]">Department of Agriculture</h1>
                    <p className="text-[1.5em] text-center">Zamboanga City - Region IX</p>
                </div>
                <img src={logo2} alt="" className="w-[5.5rem] h-[5.5rem]" />
            </div>
        </header>
    )
}

export default Header