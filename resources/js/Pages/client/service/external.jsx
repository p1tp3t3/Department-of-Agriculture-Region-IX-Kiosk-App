import ServiceList from "@/Components/list/client/service-list"
import ViewClientServiceModal from "@/Components/modal/view/view-client-service-modal"
import { ListProvider } from "@/context-provider/list-context"
import ServiceLayout from "@/Layouts/service-layout"
import { useState } from "react"

const External = (props) => {
    const [viewServiceModal, openViewServiceModal] = useState(false);

    return (
        <ServiceLayout type='service'>
            <ViewClientServiceModal
                open={viewServiceModal}
                onClose={() => openViewServiceModal(false)}
            />
            <div className="grid gap-6">
                <div>
                    <h1 className="text-2xl font-semibold">External Services</h1>
                </div>
                <div>
                    <ListProvider viewInfo={openViewServiceModal}>
                        <ServiceList />
                    </ListProvider>
                </div>
            </div>
        </ServiceLayout>
    )
}

export default External