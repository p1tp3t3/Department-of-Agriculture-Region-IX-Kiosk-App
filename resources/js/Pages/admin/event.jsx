import NormalBtn from "@/Components/button/normal-btn"
import SearchBar from "@/Components/input/search-bar"
import EventList from "@/Components/list/admin/event-list"
import AddEventModal from "@/Components/modal/submit/add/add-event-modal"
import EditEventModal from "@/Components/modal/submit/edit/edit-event-modal"
import ViewAdminEventModal from "@/Components/modal/view/view-admin-event-modal"
import EventsCalendar from "@/Components/other/event-calendar"
import AuthLayout from "@/Layouts/auth-layout"
import { Plus } from "lucide-react"
import { useState } from "react"

const AdminEvent = (props) => {
    const [addEventModal, openAddEventModal] = useState(false),
          [viewEventModal, openViewEventModal] = useState(false),
          [editEventModal, openEditEventModal] = useState(false),
          [date, setDate] = useState(''),
          [event_list, setEventList] = useState(props.event_list),
          [data, setData] = useState(null)

    const openAddEvent = (date) => {
        setDate(date)
        openAddEventModal(!addEventModal)
    }
    const openEditEvent = (d) => {
        const prevData = {
            content: d.content,
            created_at: d.created_at,
            date_time_end: d.date_time_end,
            date_time_start: d.date_time_start,
            id: d.id,
            raw_date_time_end: d.raw_date_time_end,
            raw_date_time_start: d.raw_date_time_start,
            title: d.title,
            get_date: date,
        }
        setData(prevData)
        openViewEventModal(false)
        openEditEventModal(!editEventModal)
    }
    const openViewEvent = (date) => {
        setDate(date)
        openViewEventModal(!viewEventModal)
    }
    return (
        <AuthLayout>
            <ViewAdminEventModal
                open={viewEventModal}
                onClose={() => openViewEventModal(!viewEventModal)}
                date={date}
                setter={setEventList}
                openEditEventModal={openEditEvent}
            />
            <EditEventModal
                open={editEventModal}
                onClose={() => openEditEventModal(!editEventModal)}
                setter={setEventList}
                data={data}
            />
            <AddEventModal
                open={addEventModal}
                onClose={() => openAddEventModal(!addEventModal)}
                date={date}
                setter={setEventList}
            />
            <div className="grid gap-6">
                <div>
                    <h1 className="text-2xl font-semibold">Manage Events</h1>
                </div>
                <div className="grid gap-5">
                    <div className="flex gap-5">
                        <div className="w-full top-5">
                            <EventsCalendar 
                                setter={setEventList}
                                eventList={event_list}
                                openAddEventModal={openAddEvent}
                                openViewEventModal={openViewEvent}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </AuthLayout>
    )
}

export default AdminEvent