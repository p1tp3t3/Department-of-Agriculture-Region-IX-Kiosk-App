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
                <div className="flex flex-col xl:flex-row gap-5">
                    {/* Left Content */}
                    <div className="w-full flex flex-col gap-5 min-w-0">
                        <InfoSection title="Vision" description={orgInfo?.vision} />
                        <InfoSection title="Mission" description={orgInfo?.mission} />
                        <InfoSection title="Mandate" description={orgInfo?.mandate} />
                    </div>

                    {/* Right Sidebar */}
                    <div className="w-full xl:w-[30rem] xl:flex-shrink-0 flex flex-col gap-5">
                        <DateTimeCard />
                        <ListProvider viewInfo={viewFloor}>
                            <FloorList list={props.building_list} />
                        </ListProvider>
                    </div>
                </div>

                <div className="p-4 sm:p-5 grid gap-5 bg-white rounded-md">
                    <div>
                        <h1 className="text-[1.1em] sm:text-[1.3em] lg:text-[1.5em] font-bold">
                            Latest Services Available
                        </h1>
                    </div>

                    <div className="w-full max-h-[45rem] overflow-y-auto">
                        <ListProvider viewInfo={viewService}>
                            <ServiceList list={props.latest_service_list} />
                        </ListProvider>
                    </div>
                </div>
            </div>
        </OverviewLayout>
    )
}

const InfoSection = ({ title, description }) => {
    return (
        <div className="p-4 sm:p-5 bg-white border-l-[5px] border-l-green-500 space-y-3 rounded-sm">
            <h1 className="text-[1.4em] sm:text-[1.7em] lg:text-[2em] font-bold break-words">
                {title}
            </h1>
            <div className="whitespace-pre-line text-[0.85em] sm:text-[0.9em] break-words">
                {description}
            </div>
        </div>
    )
}

export default Dashboard