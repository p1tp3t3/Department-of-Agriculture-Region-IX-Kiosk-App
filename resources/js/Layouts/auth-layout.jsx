import { useState } from "react"
import AdminSideBar from "@/Components/navigation/admin-side-bar"
import ConfirmProvider from "@/context-provider/confirmation-context"
import { ToastProvider } from "@/context-provider/output-toast-context"
import { Menu } from "lucide-react"
import { ImageViewProvider } from "@/context-provider/image-view-provider"

const AuthLayout = ({ children }) => {

    const [openSidebar, setOpenSidebar] = useState(false)

    return (
        <ImageViewProvider>
            <ToastProvider>
                <ConfirmProvider>
                    <div className="flex min-h-screen bg-gray-100">

                        {/* SIDEBAR */}
                        <AdminSideBar
                            open={openSidebar}
                            onClose={() => setOpenSidebar(false)}
                        />

                        {/* CONTENT */}
                        <div className="flex-1 flex flex-col">

                            {/* MOBILE HEADER */}
                            <div className="lg:hidden flex items-center gap-3 px-4 py-2 bg-white border-b sticky top-0 z-10">
                                <button
                                    onClick={() => setOpenSidebar(true)}
                                    className="p-2 rounded-md hover:bg-gray-100"
                                >
                                    <Menu className="w-6 h-6" />
                                </button>

                                <span className="font-semibold">
                                    Admin Panel
                                </span>
                            </div>

                            <div className="w-full p-5">
                                {children}
                            </div>

                        </div>

                    </div>
                </ConfirmProvider>
            </ToastProvider>
        </ImageViewProvider>
    )
}

export default AuthLayout