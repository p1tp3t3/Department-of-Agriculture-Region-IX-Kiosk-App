import NormalBtn from "@/Components/button/normal-btn"
import SearchBar from "@/Components/input/search-bar"
import EventList from "@/Components/list/admin/event-list"
import AddEventModal from "@/Components/modal/submit/add/add-event-modal"
import EventsCalendar from "@/Components/other/event-calendar"
import AuthLayout from "@/Layouts/auth-layout"
import { Plus } from "lucide-react"
import { useState } from "react"

const AdminEvent = (props) => {
    const [addEventModal, openAddEventModal] = useState(false),
          [date, setDate] = useState(''),
          [event_list, setEventList] = useState(props.event_list)

    const openAddEvent = (date) => {
        setDate(date)
        openAddEventModal(!addEventModal)
    }
    return (
        <AuthLayout>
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
                            />
                        </div>
                    </div>
                </div>
            </div>
        </AuthLayout>
    )
}

export default AdminEvent