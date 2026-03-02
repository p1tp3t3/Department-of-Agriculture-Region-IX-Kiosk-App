import EmployeeList from "@/Components/list/client/employee-list"
import ServiceList from "@/Components/list/client/service-list"
import ViewClientServiceModal from "@/Components/modal/view/view-client-service-modal"
import { ListProvider } from "@/context-provider/list-context"
import OverviewLayout from "@/Layouts/overview-layout"
import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"

const Facility = (props) => {
    const facility = props.facility
    const [tab, setTab] = useState('employees')

    const tabList = [
        ['Employees', 'employees'],
        ['Organizational Chart', 'org-charts'],
        ['Services', 'services'],
    ]
    
    return (
        <OverviewLayout>
            <div className="grid gap-8">
                <div>
                    <div className="relative h-[23rem]">
                        <img
                            src={`/images/facility/${facility.picture}`}
                            alt={facility.name}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                        <h3 className="absolute bottom-5 left-5 text-2xl font-semibold text-white">
                            {facility.name} ({facility.building_name} - {facility.floor_name})
                        </h3>
                    </div>
                </div>
                <div className="flex gap-5">
                    <div>
                        <div className="w-[20rem] bg-white p-5 flex-shrink-0 flex flex-col gap-3 rounded-md shadow-md">
                            <div className="text-[1.3em] font-bold">
                                <h1>About the Department</h1>
                            </div>
                            <div>
                                <About text={facility.description} />
                            </div>
                        </div>
                    </div>
                    <div className="w-full bg-white px-5 py-3 rounded-md shadow-md">
                        <div className="flex gap-2 border-b border-gray-200">
                            {tabList.map((e, i) =>
                            <button
                                onClick={() => setTab(e[1])}
                                key={i}
                                className={`
                                px-4 py-2 text-lg font-medium border-b-2 transition
                                ${
                                    tab === e[1]
                                    ? "border-green-600 text-green-700"
                                    : "border-transparent text-gray-500 hover:text-gray-700"
                                }
                                `}
                            >
                                {e[0]}
                            </button>
                            )}
                        </div>
                        <div>
                            <AnimatePresence mode="wait">
                                {tab === "employees" && (
                                <motion.div
                                    key="employees"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.25, ease: "easeOut" }}
                                    className="grid gap-5"
                                >
                                    <Employees employees={facility.employees} />
                                </motion.div>)}
                                {tab === "org-charts" && (
                                <motion.div
                                    key="org-chart"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.25, ease: "easeOut" }}
                                    className="grid gap-5"
                                >
                                    <OrgChart />
                                </motion.div>)}
                                {tab === "services" && (
                                <motion.div
                                    key="services"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.25, ease: "easeOut" }}
                                    className="grid gap-5"
                                >
                                    <Services list={facility.services}/>
                                </motion.div>)}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </OverviewLayout>
    )
}


const About = ({ text }) => {
    return (
        <div>
            <div className="text-[1em]">
                <p>{text}</p>
            </div>
        </div>
    )
}
const Employees = ({ employees = [] }) => {
    return (
        <div>
            <EmployeeList list={employees} />
        </div>
    )
}
const OrgChart = ({ chart }) => {
    return (
        <div>
            organizational chart
        </div>
    )
}
const Services = ({ list = [] }) => {
    const [viewServiceModal, openViewServiceModal] = useState(false)
    

    return (
        <div>
            <ViewClientServiceModal
                open={viewServiceModal}
                onClose={() => openViewServiceModal(false)}
            />
            <ListProvider viewInfo={openViewServiceModal}>
                <ServiceList list={list} />
            </ListProvider>
        </div>
    )
}
export default Facility