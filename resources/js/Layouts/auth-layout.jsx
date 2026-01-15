import AdminSideBar from "@/Components/navigation/admin-side-bar"
import ConfirmProvider from "@/context-provider/confirmation-context"
import { ToastProvider } from "@/context-provider/output-toast-context"

const AuthLayout = ({ children }) => {
    return (
        <ToastProvider>
            <ConfirmProvider>
                <div className="w-full flex bg-gray-100">
                    <AdminSideBar />
                    <div className="w-full">
                        <div className="w-full p-5" style={{margin: '0 auto'}}>
                            {children}
                        </div>
                    </div>
                </div>
            </ConfirmProvider>
        </ToastProvider>
    )   
}
export default AuthLayout