import ServiceList from "@/Components/list/client/service-list"
import ViewClientServiceModal from "@/Components/modal/view/view-client-service-modal"
import { ListProvider } from "@/context-provider/list-context"
import OverviewLayout from "@/Layouts/overview-layout"
import { useState } from "react"

const Service = (props) => {
    const [viewServiceModal, openViewServiceModal] = useState(false),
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
            <div>
                <ListProvider viewInfo={openModal}>
                    <ServiceList list={props.service_list} />
                </ListProvider>
            </div>
        </OverviewLayout>
    )
}

export default Service