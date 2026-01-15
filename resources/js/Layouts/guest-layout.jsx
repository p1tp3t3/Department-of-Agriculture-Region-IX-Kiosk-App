import ClientSideBar from "@/Components/navigation/client-side-bar"

const GuestLayout = ({ children }) => {
    return (
        <div className="w-[100%] flex">
            <div className="w-full">
                {children}
            </div>
        </div>
    )
}
export default GuestLayout