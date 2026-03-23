import EmployeeList from "@/Components/list/client/employee-list"
import ServiceList from "@/Components/list/client/service-list"
import ViewClientServiceModal from "@/Components/modal/view/view-client-service-modal"
import { useImageViewer } from "@/context-provider/image-view-provider"
import { ListProvider } from "@/context-provider/list-context"
import OverviewLayout from "@/Layouts/overview-layout"
import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"

const Facility = (props) => {
    const facility = props.facility
    const [tab, setTab] = useState("services")

    const tabList = [
        ["Services", "services"],
        ["Location", "location"],
        ["Employees", "employees"],
    ]

    return (
        <OverviewLayout>
            <div className="grid gap-8">

                {/* ================= HERO IMAGE ================= */}
                <Image facility={facility} />
                {/* ================= CONTENT ================= */}
                <div className="flex flex-col lg:flex-row gap-6">

                    {/* ================= SIDEBAR ================= */}
                    <div className="w-full lg:w-[35rem]">
                        <div className="bg-white p-5 rounded-md shadow-md flex flex-col gap-3">
                            <div className="text-lg sm:text-xl font-bold">
                                <h1>About the Department</h1>
                            </div>

                            <About text={facility.description} />
                        </div>
                    </div>
                    {/* ================= MAIN PANEL ================= */}
                    <div className="w-full bg-white rounded-md shadow-md">

                        {/* Tabs */}
                        <div className="flex flex-wrap gap-2 border-b border-gray-200 px-4 pt-3">
                            {tabList.map((e, i) => (
                                <button
                                    key={i}
                                    onClick={() => setTab(e[1])}
                                    className={`
                                        px-4 py-2 text-sm sm:text-lg font-medium border-b-2 transition
                                        ${
                                            tab === e[1]
                                                ? "border-green-600 text-green-700"
                                                : "border-transparent text-gray-500 hover:text-gray-700"
                                        }
                                    `}
                                >
                                    {e[0]}
                                </button>
                            ))}
                        </div>

                        {/* Tab Content */}
                        <div className="p-4 sm:p-5">
                            <AnimatePresence mode="wait">

                                {tab === "employees" && (
                                    <motion.div
                                        key="employees"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.25 }}
                                        className="grid gap-5"
                                    >
                                        <Employees employees={facility.employees} />
                                    </motion.div>
                                )}

                                {tab === "services" && (
                                    <motion.div
                                        key="services"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.25 }}
                                        className="grid gap-5"
                                    >
                                        <Services list={facility.services} />
                                    </motion.div>
                                )}

                                {tab === "location" && (
                                    <motion.div
                                        key="location"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.25 }}
                                    >
                                        <LocationImage list={facility?.location != null ? JSON.parse(facility?.location) : []} />
                                    </motion.div>
                                )}

                            </AnimatePresence>
                        </div>

                    </div>

                </div>
            </div>
        </OverviewLayout>
    )
}

/* ================= ABOUT ================= */

const About = ({ text }) => {
    return (
        <div className="text-sm sm:text-base text-gray-700 leading-relaxed">
            <p>{text}</p>
        </div>
    )
}

/* ================= EMPLOYEES ================= */

const Employees = ({ employees = [] }) => {
    return (
        <div>
            <EmployeeList list={employees} />
        </div>
    )
}

/* ================= SERVICES ================= */

const Services = ({ list = [] }) => {

    const [viewServiceModal, openViewServiceModal] = useState(false)
    const [serviceId, setServiceId] = useState(0)

    const viewService = (id) => {
        setServiceId(id)
        openViewServiceModal(true)
    }

    return (
        <div>
            <ViewClientServiceModal
                open={viewServiceModal}
                onClose={() => openViewServiceModal(false)}
                serviceId={serviceId}
            />

            <ListProvider viewInfo={viewService}>
                <ServiceList list={list} />
            </ListProvider>
        </div>
    )
}

const LocationImage = ({
  list = []
}) => {

  const { viewImage } = useImageViewer()

  const newList = list.length != 0 ? list.map((e, i) => `/images/facility-location/${e}`) : []

  if (!list.length) {
    return (
      <div className="text-center text-gray-400 text-lg py-10">
        No images available
      </div>
    )
  }

  return (
    <div className="max-h-[26rem] overflow-y-auto pr-2">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

        {newList.map((e, i) => (
          <div
            key={i}
            onClick={() => viewImage('carousel', newList, i)}
            className="cursor-pointer rounded-md overflow-hidden group"
          >
            <img
              src={e}
              alt=""
              className="
                w-full h-32 object-cover
                transition duration-300
                group-hover:scale-105
              "
            />
          </div>
        ))}

      </div>
    </div>
  )
}

const Image = ({ facility }) => {
    const { viewImage } = useImageViewer()

    return (
        <div className="relative h-[18rem] sm:h-[22rem] md:h-[26rem] lg:h-[28rem] rounded-md overflow-hidden">
        <img
            src={`/images/facility/${facility.picture}`}
            alt={facility.name}
            className="w-full h-full object-cover"
            onClick={() => viewImage('single', `/images/facility/${facility.picture}`)}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" onClick={() => viewImage('single', `/images/facility/${facility.picture}`)} ></div>

        <h3 className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 text-xl sm:text-2xl font-semibold text-white">
            {facility.name} ({facility.building_name} - {facility.floor_name})
        </h3>
    </div>
    )
}

export default Facility