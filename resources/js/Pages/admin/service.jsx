import NormalBtn from "@/Components/button/normal-btn"
import SearchBar from "@/Components/input/search-bar"
import ServiceList from "@/Components/list/admin/service-list"
import AddServiceModal from "@/Components/modal/submit/add/add-service-modal"
import EditServiceModal from "@/Components/modal/submit/edit/edit-service-modal"
import { ListProvider } from "@/context-provider/list-context"
import AuthLayout from "@/Layouts/auth-layout"
import { Plus } from "lucide-react"
import { useState } from "react"

const AdminService = (props) => {

    const [addServiceModal, openAddServiceModal] = useState(false),
          [editServiceModal, openEditServiceModal] = useState(false),
          [service_list, setServiceList] = useState(props.service_list),
          [data, setData] = useState(null)

    const editService = (obj) => {
        setData(obj)
        openEditServiceModal(true)
    }
    return (
        <AuthLayout>
            <AddServiceModal
                open={addServiceModal}
                onClose={() => openAddServiceModal(!addServiceModal)}
                departments={props.facility_list}
                setter={setServiceList}
            />
            <EditServiceModal
                open={editServiceModal}
                onClose={() => openEditServiceModal(!editServiceModal)}
                departments={props.facility_list}
                setter={setServiceList}
                setData={setData}
                prevData={data}
            />
            <div className="grid gap-6">
                <div>
                    <h1 className="text-2xl font-semibold">Manage Services</h1>
                </div>
                <div className="grid gap-5">
                    <div className="flex justify-between">
                        <div className="w-[25rem]">
                            <SearchBar
                                onSearch={(e) => {
                                    const raw = props.service_list
                                    const val = e.target.value.toLowerCase()

                                    setServiceList((val != '') ? service_list.filter((el, _) => el.name.toLowerCase().includes(val)) : raw)
                                }}
                            />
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
                        <ListProvider setter={setServiceList} editInfo={editService}>
                            <ServiceList list={service_list}/>
                        </ListProvider>
                    </div>
                </div>
            </div>
        </AuthLayout>
    )
}

export default AdminService