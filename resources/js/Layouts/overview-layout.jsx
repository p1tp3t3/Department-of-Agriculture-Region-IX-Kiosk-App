import { useState } from "react"
import ClientSideBar from "@/Components/navigation/client-side-bar"
import Header from "@/Components/other/client-header"
import { MessageCircle } from "lucide-react"
import SendFeedBackModal from "@/Components/modal/submit/add/send-feedback-modal"
import { ToastProvider } from "@/context-provider/output-toast-context"
import { ImageViewProvider } from "@/context-provider/image-view-provider"

const OverviewLayout = ({ children }) => {
    const [openSidebar, setOpenSidebar] = useState(false),
          [feedbackModal, openFeedbackModal] = useState(false)

    return (
        <ImageViewProvider>
            <ToastProvider>
                <div className="w-full min-h-screen flex bg-gray-100">
                    <ClientSideBar
                        type="overview"
                        open={openSidebar}
                        onClose={() => setOpenSidebar(false)}
                    />
                    <div className="w-full min-w-0">
                        <Header onMenuClick={() => setOpenSidebar(true)} />
                        <div className="w-full p-3 sm:p-5" style={{ margin: "0 auto" }}>
                            {children}
                        </div>
                    </div>
                    <div className="fixed grid bottom-5 right-5">
                        <SendFeedBackModal
                            open={feedbackModal}
                            onClose={openFeedbackModal}
                        />
                        <button onClick={() => openFeedbackModal(!feedbackModal)} className="w-[3rem] h-[3rem] justify-self-end bg-green-500 text-white rounded-full grid place-items-center">
                            <MessageCircle className="w-7 h-7" />
                        </button>
                    </div>
                </div>
            </ToastProvider>
        </ImageViewProvider>
    )
}

export default OverviewLayout