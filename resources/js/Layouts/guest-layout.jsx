import { ToastProvider } from "@/context-provider/output-toast-context"

const GuestLayout = ({ children }) => {
    return (
        <ToastProvider>
            <div className="w-[100%] flex">
                <div className="w-full">
                    {children}
                </div>
            </div>
        </ToastProvider>
    )
}
export default GuestLayout