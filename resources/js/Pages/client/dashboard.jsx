import DateTimeCard from "@/Components/card/date-time-card"
import FloorList from "@/Components/list/client/floor-list"
import ServiceList from "@/Components/list/client/service-list"
import ViewClientFloorDepartmentModal from "@/Components/modal/view/view-client-floor-department-modal"
import ViewClientServiceModal from "@/Components/modal/view/view-client-service-modal"
import { ListProvider } from "@/context-provider/list-context"
import OverviewLayout from "@/Layouts/overview-layout"
import { useState } from "react"

const Dashboard = (props) => {
    const [viewFloorDepartmentModal, openViewFloorDepartmentModal] = useState(false),
          [viewServiceModal, openViewServiceModal] = useState(false),
          [floorId, setFloorId] = useState(0),
          [serviceId, setServiceId] = useState(0)

    const viewFloor = (id) => {
        setFloorId(id)
        openViewFloorDepartmentModal(true)
    }
    const viewService = (id) => {
        setServiceId(id)
        openViewServiceModal(true)
    }
    const orgInfo = props.org_info
    return (
        <OverviewLayout>
            <ViewClientFloorDepartmentModal
                open={viewFloorDepartmentModal}
                onClose={() => openViewFloorDepartmentModal(false)}
                id={floorId}
            />
            <ViewClientServiceModal
                open={viewServiceModal}
                onClose={() => openViewServiceModal(false)}
                serviceId={serviceId}
            />
            <div className="grid gap-5">
                <div className="flex gap-5">
                    <div className="w-full flex flex-col gap-5">
                        <InfoSection title='Vision' description={orgInfo.vision} />
                        <InfoSection title='Mission' description={orgInfo.mission} />
                        <InfoSection title='Mandate' description={orgInfo.mandate} />
                    </div>
                    <div className="w-[30rem] flex-shrink-0 flex flex-col gap-5">
                        <DateTimeCard />
                        <ListProvider viewInfo={viewFloor}>
                            <FloorList list={props.building_list} />
                        </ListProvider>
                    </div>
                </div>
                <div className="p-5 grid gap-5 bg-white rounded-md">
                    <div>
                        <h1 className="text-[1.5em] font-bold">Latest Services Available</h1>
                    </div>
                    <div className="w-full h-[45rem] overflow-hidden overflow-y-auto">
                        <ListProvider viewInfo={viewService}>
                            <ServiceList
                                list={props.latest_service_list}
                            />
                        </ListProvider>
                    </div>
                </div>
            </div>
        </OverviewLayout>
    )
}

const InfoSection = ({ title, description }) => {
    return (
        <div className="p-5 bg-white border-l-[5px] border-l-green-500 space-y-3">
            <h1 className="text-[2em] font-bold">{title}</h1>
            <div className="whitespace-pre-line text-[0.9em]">
                {description}
            </div>
        </div>
    )
}
export default Dashboard