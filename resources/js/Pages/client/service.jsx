import DropDownField from "@/Components/input/dropdown"
import SearchBar from "@/Components/input/search-bar"
import ServiceList from "@/Components/list/client/service-list"
import ViewClientServiceModal from "@/Components/modal/view/view-client-service-modal"
import { ListProvider } from "@/context-provider/list-context"
import OverviewLayout from "@/Layouts/overview-layout"
import { useState } from "react"

const Service = (props) => {
    const [viewServiceModal, openViewServiceModal] = useState(false),
          [serviceList, setServiceList] = useState(props.service_list),
          [id, setId] = useState('')

        
    const openModal = (i) => {
        setId(i)
        openViewServiceModal(true)
    }

    return (
        <OverviewLayout>
            <ViewClientServiceModal
                open={viewServiceModal}
                onClose={() => openViewServiceModal(false)}
                serviceId={id}
            />
            <div className="grid gap-5">
                <div className="flex gap-2">
                    <div className="w-full">
                        <SearchBar
                            placeholder="Search Service Name"
                            onSearch={(e) => {
                                const raw = props.service_list
                                const v = e.target.value.toLowerCase()

                                setServiceList((v != '') ? raw.filter((el, _) => el.name.toLowerCase().includes(v)) : raw)
                            }}
                        />
                    </div>
                    <div className="w-[30rem]">
                        <DropDownField
                            def="Select Division"
                            list={props.department_list}
                            onChange={(e) => {
                                const raw = props.service_list
                                const v = e.target.value

                                setServiceList((v != '') ? raw.filter((el, _) => el.department_id == v) : raw)
                            }}
                        />
                    </div>
                </div>
                <ListProvider viewInfo={openModal}>
                    <ServiceList list={serviceList} />
                </ListProvider>
            </div>
        </OverviewLayout>
    )
}

export default Service