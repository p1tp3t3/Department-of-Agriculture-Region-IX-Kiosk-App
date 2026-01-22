import NormalBtn from "@/Components/button/normal-btn"
import ViewClientFloorModal from "@/Components/modal/view/view-client-floor-modal"
import OverviewLayout from "@/Layouts/overview-layout"

const FloorDirectory = (props) => {
    const building = props.building
    return (
        <OverviewLayout>
            <ViewClientFloorModal
            />
            <div className="grid gap-8">
                <div>
                    <div className="relative h-[20rem]">
                        <img
                            src={'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnVpbGRpbmd8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60'}
                            alt={building.name}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                        <h3 className="absolute bottom-5 left-5 text-2xl font-semibold text-white">
                            {building.name}
                        </h3>
                    </div>
                </div>
                <div>
                    <section className="w-full">
                        <div className="grid gap-2">
                            {building.floor.map((floor) => (
                                <div key={floor.id} className="p-6 bg-white rounded-md shadow-md border border-slate-200 flex gap-5">
                                    <div className="w-[25rem] object-cover">
                                        <img src={`https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnVpbGRpbmd8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60`} className="rounded-md" alt="" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold mb-2">{floor.name}</h4>
                                        <p className="text-gray-600 mb-4">Number of Facilities: {floor.count}</p>
                                        <div>
                                            <NormalBtn>
                                                View Facilities
                                            </NormalBtn>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </OverviewLayout>
    )
}

export default FloorDirectory