import NormalBtn from "@/Components/button/normal-btn"
import SearchBar from "@/Components/input/search-bar"
import ServiceList from "@/Components/list/admin/service-list"
import AddServiceModal from "@/Components/modal/submit/add/add-service-modal"
import AuthLayout from "@/Layouts/auth-layout"
import { Plus } from "lucide-react"
import { useState } from "react"

const AdminService = (props) => {

    const [addServiceModal, openAddServiceModal] = useState(false)
    return (
        <>
        <AuthLayout>
            <AddServiceModal
                open={addServiceModal}
                onClose={() => openAddServiceModal(!addServiceModal)}
            />
            <div className="grid gap-6">
                <div>
                    <h1 className="text-2xl font-semibold">Manage Services</h1>
                </div>
                <div className="grid gap-5">
                    <div className="flex justify-between">
                        <div className="w-[25rem]">
                            <SearchBar />
                        </div>
                        <div className="flex-shrink-0">
                            <NormalBtn
                                onClick={() => openAddServiceModal(true) }
                            >
                                <Plus /> New Service
                            </NormalBtn>
                        </div>
                    </div>
                    <div>
                        <ServiceList />
                    </div>
                </div>
            </div>
        </AuthLayout>
        </>
    )
}

export default AdminService