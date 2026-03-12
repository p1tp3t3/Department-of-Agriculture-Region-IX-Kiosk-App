import AuthLayout from "@/Layouts/auth-layout"
import NormalBtn from "@/Components/button/normal-btn"
import SearchBar from "@/Components/input/search-bar"
import { Plus } from "lucide-react"
import { useState } from "react"
import AddBuildingModal from "@/Components/modal/submit/add/add-building-modal"
import BuildingList from "@/Components/list/admin/building-list"
import { ListProvider } from "@/context-provider/list-context"

const Building = (props) => {

    const [addBuildingModal, setAddBuildingModal] = useState(false)
    const [building_list, setBuildingList] = useState(props.building_list)

    return (
        <AuthLayout>
            <AddBuildingModal
                open={addBuildingModal}
                onClose={setAddBuildingModal}
                setter={setBuildingList}
            />
            <div className="grid gap-6">
                <h1 className="text-2xl font-semibold">Manage Buildings</h1>
                <div className="grid gap-5">
                    {/* Toolbar */}
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="w-[15rem]">
                            <SearchBar 
                                placeholder="Search Building"
                                onSearch={(e) => {
                                    const raw = props.building_list
                                    const v = e.target.value.toLowerCase()

                                    setBuildingList((v != '') ? raw.filter((el, _) => el.name.toLowerCase().includes(v)) : raw)
                                }}
                            />
                        </div>

                        {/* Create Dropdown */}
                        <div className="relative">
                            <NormalBtn
                                onClick={() => setAddBuildingModal(!addBuildingModal)}
                            >
                                <Plus className="w-4 h-4" />
                                New Building
                            </NormalBtn>
                        </div>
                    </div>
                    <div>
                        <ListProvider setter={setBuildingList}>
                            <BuildingList
                                list={building_list}
                            />
                        </ListProvider>
                    </div>
                </div>
            </div>
        </AuthLayout>
    )
}

export default Building