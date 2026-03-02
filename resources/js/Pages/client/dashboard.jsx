import DateTimeCard from "@/Components/card/date-time-card"
import FloorList from "@/Components/list/client/floor-list"
import ViewClientFloorDepartmentModal from "@/Components/modal/view/view-client-floor-department-modal"
import ImgCarousel from "@/Components/other/img-carousel"
import { ListProvider } from "@/context-provider/list-context"
import OverviewLayout from "@/Layouts/overview-layout"
import { useState } from "react"

const Dashboard = (props) => {
    const [viewFloorDepartmentModal, openViewFloorDepartmentModal] = useState(false),
          [floorId, setFloorId] = useState(0)

    const viewFloor = (id) => {
        setFloorId(id)
        openViewFloorDepartmentModal(true)
    }
    const orgInfo = props.org_info
    return (
        <OverviewLayout>
            <ViewClientFloorDepartmentModal
                open={viewFloorDepartmentModal}
                onClose={() => openViewFloorDepartmentModal(false)}
                id={floorId}
            />
            <div>
                <div className="flex gap-5">
                    <div className="w-full flex flex-col gap-5">
                        <InfoSection title='Vision' description='Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque, quidem esse! Sequi pariatur libero quas blanditiis excepturi, ullam voluptatem tenetur dicta provident tempore ex debitis illum fugit ipsum atque aperiam.' />
                        <InfoSection title='Mission' description='Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque, quidem esse! Sequi pariatur libero quas blanditiis excepturi, ullam voluptatem tenetur dicta provident tempore ex debitis illum fugit ipsum atque aperiam.' />
                        <InfoSection title='Mandate' description='Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque, quidem esse! Sequi pariatur libero quas blanditiis excepturi, ullam voluptatem tenetur dicta provident tempore ex debitis illum fugit ipsum atque aperiam.' />
                    </div>
                    <div className="w-[30rem] flex-shrink-0 flex flex-col gap-5">
                        <DateTimeCard />
                        <ListProvider viewInfo={viewFloor}>
                            <FloorList list={props.building_list} />
                        </ListProvider>
                    </div>
                </div>
                <div>
                    latest services
                </div>
            </div>
        </OverviewLayout>
    )
}

const InfoSection = ({ title, description }) => {
    return (
        <div className="p-5 bg-white border-l-[5px] border-l-green-500 space-y-3">
            <h1 className="text-[2em] font-bold">{title}</h1>
            <p className="">{description}</p>
        </div>
    )
}
export default Dashboard