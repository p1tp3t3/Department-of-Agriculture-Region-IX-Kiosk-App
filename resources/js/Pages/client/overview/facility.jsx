import EmployeeList from "@/Components/list/client/employee-list"
import ServiceList from "@/Components/list/client/service-list"
import ViewClientServiceModal from "@/Components/modal/view/view-client-service-modal"
import { ListProvider } from "@/context-provider/list-context"
import OverviewLayout from "@/Layouts/overview-layout"
import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"

const Facility = (props) => {
    const facility = props.facility
    const [tab, setTab] = useState('about')

    const tabList = [
        ['About', 'about'], 
        ['Employees', 'employees'],
        ['Services', 'internal-services']
    ]
    
    return (
        <OverviewLayout>
            <div className="grid gap-8">
                <div>
                    <div className="relative h-[23rem]">
                        <img
                            src={'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnVpbGRpbmd8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60'}
                            alt={facility.name}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                        <h3 className="absolute bottom-5 left-5 text-2xl font-semibold text-white">
                            {facility.name}
                        </h3>
                    </div>
                </div>
                <div>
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
                </div>
                <div>
                    <AnimatePresence mode="wait">
                        {tab === "about" && (
                        <motion.div
                            key="about"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="grid gap-5"
                        >
                            <About />
                        </motion.div>)}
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
                        {tab === "internal-services" && (
                        <motion.div
                            key="internal-services"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="grid gap-5"
                        >
                            <Services />
                        </motion.div>)}
                    </AnimatePresence>
                </div>
            </div>
        </OverviewLayout>
    )
}


const About = () => {
    return (
        <div>
            <div className="text-[1.2em]">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias nulla perspiciatis cupiditate officia ut itaque tenetur ullam autem molestias obcaecati, vel in dignissimos ea iure natus maiores dolor rem ab.</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias nulla perspiciatis cupiditate officia ut itaque tenetur ullam autem molestias obcaecati, vel in dignissimos ea iure natus maiores dolor rem ab.</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias nulla perspiciatis cupiditate officia ut itaque tenetur ullam autem molestias obcaecati, vel in dignissimos ea iure natus maiores dolor rem ab.</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias nulla perspiciatis cupiditate officia ut itaque tenetur ullam autem molestias obcaecati, vel in dignissimos ea iure natus maiores dolor rem ab.</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias nulla perspiciatis cupiditate officia ut itaque tenetur ullam autem molestias obcaecati, vel in dignissimos ea iure natus maiores dolor rem ab.</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias nulla perspiciatis cupiditate officia ut itaque tenetur ullam autem molestias obcaecati, vel in dignissimos ea iure natus maiores dolor rem ab.</p>
            </div>
        </div>
    )
}
const Employees = ({ employees }) => {
    return (
        <div>
            
            <EmployeeList list={employees} />
        </div>
    )
}
const Services = () => {
    const [viewServiceModal, openViewServiceModal] = useState(false)

    return (
        <div>
            <ViewClientServiceModal
                open={viewServiceModal}
                onClose={() => openViewServiceModal(false)}
            />
            <ListProvider viewInfo={openViewServiceModal}>
                <ServiceList />
            </ListProvider>
        </div>
    )
}
export default Facility