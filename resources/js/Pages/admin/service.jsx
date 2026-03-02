import NormalBtn from "@/Components/button/normal-btn"
import SearchBar from "@/Components/input/search-bar"
import ServiceList from "@/Components/list/admin/service-list"
import AddServiceModal from "@/Components/modal/submit/add/add-service-modal"
import { ListProvider } from "@/context-provider/list-context"
import AuthLayout from "@/Layouts/auth-layout"
import { Plus } from "lucide-react"
import { useState } from "react"

const AdminService = (props) => {

    const [addServiceModal, openAddServiceModal] = useState(false),
          [service_list, setServiceList] = useState(props.service_list)

    return (
        <AuthLayout>
            <AddServiceModal
                open={addServiceModal}
                onClose={() => openAddServiceModal(!addServiceModal)}
                departments={props.facility_list}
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
                        <ListProvider setter={setServiceList}>
                            <ServiceList list={service_list}/>
                        </ListProvider>
                    </div>
                </div>
            </div>
        </AuthLayout>
    )
}

export default AdminService