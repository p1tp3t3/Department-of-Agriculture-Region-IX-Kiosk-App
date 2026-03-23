import NormalBtn from "@/Components/button/normal-btn"
import SearchBar from "@/Components/input/search-bar"
import OrganizationalChartList from "@/Components/list/admin/organizational-chart-list"
import AddOrganizationalChartModal from "@/Components/modal/submit/add/add-organizational-chart-modal"
import { ListProvider } from "@/context-provider/list-context"
import AuthLayout from "@/Layouts/auth-layout"
import { Plus, Search } from "lucide-react"
import { useState } from "react"

const OrganizationalChart = (props) => {
    const [addChartModal, openAddChartModal] = useState(false)
    const [org_chart_list, setOrgChartList] = useState(props.org_chart_list)

    return (
        <AuthLayout>
            <AddOrganizationalChartModal
                open={addChartModal}
                onClose={openAddChartModal}
                setter={setOrgChartList}
            />
            <div className="grid gap-6">
                <div>
                    <h1 className="text-2xl font-semibold">Manage Organizational Charts</h1>
                </div>
                <div className="grid gap-5">
                    <div className="flex justify-between">
                        <div className="w-[25rem]">
                            <SearchBar />
                        </div>
                        <div className="flex-shrink-0">
                            <NormalBtn
                                onClick={() => openAddChartModal(true) }
                            >
                                <Plus /> New Chart
                            </NormalBtn>
                        </div>
                    </div>
                    <div>
                        <ListProvider setter={setOrgChartList}>
                            <OrganizationalChartList list={org_chart_list} />
                        </ListProvider>
                    </div>
                </div>
            </div>
        </AuthLayout>
    )
}

export default OrganizationalChart