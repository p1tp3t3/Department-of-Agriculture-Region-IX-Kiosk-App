import { useEffect, useState } from "react"
import ModalUp from "../effect/modal-up"
import NormalLoader from "@/Components/loader/normal-loader"
import { APICall } from "@/helpers/api-caller"
import { Building2, Layers, Briefcase, ChevronRight } from "lucide-react"
import { router } from "@inertiajs/react"

const ViewClientFloorDepartmentModal = (props) => {
    const [data, setData] = useState(null)

    useEffect(() => {
        if (props.open) {
            new APICall({
                link: `/api/floor-directory/${props.id ?? 1}`,
                setter: setData,
            }).fetch()
        } else {
            setData(null)
        }
    }, [props.open])

    return (
        <ModalUp
            open={props.open}
            onClose={props.onClose}
            modaClassName="w-[40rem]"
            title="Floor Directory"
        >
            <div className="w-full">
                {!data ? (
                    <div className="flex justify-center py-16">
                        <NormalLoader size={6} />
                    </div>
                ) : (
                    <div className="space-y-6 w-full">
                        {/* Header */}
                        <div className="bg-slate-50 rounded-lg p-4 border">
                            <div className="flex items-center gap-3">
                                <Building2 className="w-6 h-6 text-green-700" />
                                <div>
                                    <h2 className="text-xl font-semibold text-slate-800">
                                        {data?.building.name} Name
                                    </h2>
                                    <div className="flex items-center gap-2 text-slate-600 text-sm mt-1">
                                        <Layers className="w-4 h-4" />
                                        {data?.name}
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Facility List */}
                        <FacilityList list={data?.facility} buildingId={data?.id} />
                    </div>
                )}
            </div>
        </ModalUp>
    )
}

/* ================= FACILITY LIST ================= */

const FacilityList = ({ 
    list = [
    { "name": "Accounting Office" },
    { "name": "HR Department" },
    { "name": "Procurement Office" }
    ],
    buildingId
}) => {
    return (
        <div className="border rounded-md overflow-hidden bg-white">
            <div className="bg-slate-100 p-4 font-semibold text-slate-700">
                Departments & Offices
            </div>

            <div className="divide-y max-h-[22rem] overflow-y-auto">
                {list.length === 0 ? (
                    <div className="p-6 text-center text-slate-500">
                        No departments available on this floor
                    </div>
                ) : (
                    list.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-4 px-4 py-2 hover:bg-green-50 transition"
                            onClick={() => router.visit(`/overview/building/${buildingId}/facility/${item.id}`)}
                        >
                            <div className="bg-green-100 text-green-700 rounded-full p-2">
                                <Briefcase className="w-4 h-4" />
                            </div>

                            <div className="flex-1">
                                <h4 className="font-bold text-slate-800">
                                    {item.name}
                                </h4>
                            </div>
                            <div>
                                <ChevronRight />
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default ViewClientFloorDepartmentModal
