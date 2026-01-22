import BuildingList from "@/Components/list/client/building-list"
import OverviewLayout from "@/Layouts/overview-layout"

const Building = (props) => {
    return (
        <OverviewLayout>
            <div>
                <BuildingList list={props.building_list} />
            </div>
        </OverviewLayout>
    )
}

export default Building