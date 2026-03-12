import { useEffect, useState } from "react"
import ModalUp from "../effect/modal-up"
import { APICall } from "@/helpers/api-caller"
import NormalLoader from "@/Components/loader/normal-loader"
import { CalendarDays, Clock, MapPin, PenBox, Trash2 } from "lucide-react"
import { useConfirm } from "@/context-provider/confirmation-context"
import { useToast } from "@/context-provider/output-toast-context"

const ViewAdminEventModal = (props) => {
    const [data, setData] = useState(null),
          { showConfirm } = useConfirm(),
          { showToast } = useToast(),
          [dateMonth, setDateMonth] = useState({
            date: '',
            month: ''
          })

    useEffect(() => {
        if (props.open && props.date) {
            const yyyy = props.date.getFullYear()
            const mm = String(props.date.getMonth() + 1).padStart(2, "0")
            const dd = String(props.date.getDate()).padStart(2, "0")

            setDateMonth({
                date: `${yyyy}-${mm}-${dd}`,
                month: `${yyyy}-${mm}`,
            })
            new APICall({
                link: `/api/event/view/${yyyy}-${mm}-${dd}`,
                setter: setData,
            }).fetch()
        } else {
            setData(null)
        }
    }, [props.open, props.date])

    const handleDelete = (data) => {
        const f = new FormData()
        f.append('id', data.id)
        f.append('date', dateMonth.date)
        f.append('month', dateMonth.month)

        showConfirm({
            title: 'Delete ' + data.title,
            message: `${data.title} Will Be Automatically Deleted. Are You Sure You Want To Delete It?`,
            onProceed: ({ done, setLoading }) => {
                setLoading(true)
                new APICall({
                    link: '/event/delete',
                    method: 'POST',
                    setter: (e) => {
                        props.setter(e.selected_list)
                        setData(e.list)
                    },
                    data: f,
                    onSuccess: () => {
                        showToast('Selected Event Has Been Deleted Successfully', 'success')
                        setLoading(false)
                        done()
                    },
                    onError: () => {
                        showToast('There Was An Error While Deleting Event', 'error')
                        setLoading(false)
                        done()
                    }
                }).fetch()
            }
        })
    }
    return (
        <ModalUp
            open={props.open}
            onClose={props.onClose}
            title="Event Details"
            modaClassName="w-[40rem]"
        >
            <div className="space-y-4">

                {/* Loader */}
                {data === null && (
                    <div className="h-[10rem] flex items-center justify-center">
                        <NormalLoader size={5} />
                    </div>
                )}

                {/* No Events */}
                {data && data.length === 0 && (
                    <div className="text-center text-gray-500 py-10">
                        No events found for this date.
                    </div>
                )}

                {/* Events List */}
                {data && data.length > 0 && (
                    <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                        {data.map((e, i) => (
                            <div
                                key={i}
                                className="border rounded-xl p-4 shadow-sm bg-white hover:shadow-md transition"
                            >
                                {/* Title */}
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                    {e.title}
                                </h3>

                                {/* Description */}
                                {e.content && (
                                    <p className="text-sm text-gray-600 mb-3">
                                        {e.content}
                                    </p>
                                )}

                                <div className="flex gap-3 w-full">
                                    <div className="space-y-2 text-sm text-gray-600 w-full">

                                        {/* Date */}
                                        <div className="flex items-center gap-2">
                                            <CalendarDays size={16} />
                                            <span>
                                                {new Date(e.created_at).toLocaleDateString()}
                                            </span>
                                        </div>

                                        {/* Time */}
                                        {(e.date_time_start || e.date_time_end) && (
                                            <div className="flex items-center gap-2">
                                                <Clock size={16} />
                                                <span>
                                                    {e.date_time_start} - {e.date_time_end}
                                                </span>
                                            </div>
                                        )}

                                        {/* Location */}
                                        {e.location && (
                                            <div className="flex items-center gap-2">
                                                <MapPin size={16} />
                                                <span>{e.location}</span>
                                            </div>
                                        )}

                                    </div>
                                    <div className="flex gap-2 text-[0.9em]">
                                        <button 
                                            className="bg-green-700 px-3 rounded-md text-white"
                                            onClick={() => props.openEditEventModal(e)}
                                        >
                                            <PenBox />
                                        </button>
                                        <button onClick={() => handleDelete(e)} className="bg-white border-green-700 border px-3 rounded-md">
                                            <Trash2 />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </ModalUp>
    )
}

export default ViewAdminEventModal