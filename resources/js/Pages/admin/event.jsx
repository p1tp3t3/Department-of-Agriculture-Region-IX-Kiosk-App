import NormalBtn from "@/Components/button/normal-btn"
import SearchBar from "@/Components/input/search-bar"
import EventList from "@/Components/list/admin/event-list"
import EventsCalendar from "@/Components/other/event-calendar"
import AuthLayout from "@/Layouts/auth-layout"
import { Plus } from "lucide-react"

const AdminEvent = (props) => {
    return (
        <AuthLayout>
            <div className="grid gap-6">
                <div>
                    <h1 className="text-2xl font-semibold">Manage Events</h1>
                </div>
                <div className="grid gap-5">
                    <div className="flex justify-between">
                        <div className="w-[18rem]">
                            <SearchBar placeholder="Search Title" />
                        </div>
                        <div className="flex-shrink-0">
                            <NormalBtn>
                                <Plus /> New Event
                            </NormalBtn>
                        </div>
                    </div>
                    <div className="flex gap-5">
                        <div className="w-full top-5"><EventsCalendar /></div>
                        <div className="w-full"><EventList /></div>
                    </div>
                </div>
            </div>
        </AuthLayout>
    )
}

export default AdminEvent