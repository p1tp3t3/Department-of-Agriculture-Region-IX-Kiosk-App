import { useContext, useRef, useState } from "react"
import { Layers, Folder, ChevronLeft, ChevronRight } from "lucide-react"
import ListContext from "@/context-provider/list-context"

const FloorList = ({
    list = [
        {
            id: "b1",
            name: "Phase 1 Building",
            floors: [
                { id: "f1", name: "Ground Floor", departments: 5 },
                { id: "f2", name: "Second Floor", departments: 7 },
                { id: "f3", name: "Third Floor", departments: 7 },
                { id: "f4", name: "Fourth Floor", departments: 7 },
            ],
        },
        {
            id: "b2",
            name: "Phase 2 Building",
            floors: [
                { id: "f1", name: "Ground Floor", departments: 5 },
                { id: "f2", name: "Second Floor", departments: 7 },
                { id: "f3", name: "Third Floor", departments: 7 },
                { id: "f4", name: "Fourth Floor", departments: 7 },
                { id: "f5", name: "Fifth Floor", departments: 7 },
                { id: "f6", name: "Sixth Floor", departments: 7 },
                { id: "f7", name: "Seventh Floor", departments: 7 },
            ],
        },
    ],
}) => {

    const [index, setIndex] = useState(0)
    const startX = useRef(0)

    const prev = () =>
        setIndex((i) => (i === 0 ? list.length - 1 : i - 1))

    const next = () =>
        setIndex((i) => (i === list.length - 1 ? 0 : i + 1))

    /* ---------- Swipe Handlers ---------- */
    const onTouchStart = (e) => (startX.current = e.touches[0].clientX)

    const onTouchEnd = (e) => {
        const diff = startX.current - e.changedTouches[0].clientX
        if (diff > 50) next()
        if (diff < -50) prev()
    }

    return (
        <div className="relative bg-white rounded-md shadow overflow-hidden h-[34rem]">
            {/* Slides */}
            <div
                className="flex h-full transition-transform duration-500"
                style={{ transform: `translateX(-${index * 100}%)` }}
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
            >
                {list.map((building) => (
                    <div
                        key={building.id}
                        className="min-w-full h-full overflow-y-auto"
                    >
                        {/* Building Header */}
                        <div className="flex items-center gap-3 px-6 py-4 border-b bg-slate-50 sticky top-0 z-10">
                            <Layers className="w-6 h-6 text-green-700" />
                            <h2 className="text-xl font-semibold text-slate-800">
                                {building.name}
                            </h2>
                            <span className="ml-auto text-sm text-slate-500">
                                {building.floor_count} Floors
                            </span>
                        </div>

                        {/* Floors */}
                        <div className="p-6 space-y-4">
                            {building.floor.map((floor) => {
                                const { viewInfo } = useContext(ListContext)

                                return (
                                    <div
                                        key={floor.id}
                                        className="flex items-center justify-between p-4 border rounded-lg bg-slate-100 hover:bg-green-50 transition"
                                        onClick={() => viewInfo(floor.id)}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Folder className="w-5 h-5 text-green-700" />
                                            <span className="font-medium text-slate-700">
                                                {floor.name}
                                            </span>
                                        </div>
                                        <span className="text-sm text-slate-500">
                                            {floor.count} Departments
                                        </span>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation */}
            <button
                onClick={prev}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white shadow rounded-full p-2 hover:bg-green-50"
            >
                <ChevronLeft className="w-6 h-6 text-green-700" />
            </button>

            <button
                onClick={next}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white shadow rounded-full p-2 hover:bg-green-50"
            >
                <ChevronRight className="w-6 h-6 text-green-700" />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {list.map((_, i) => (
                    <div
                        key={i}
                        className={`h-2 rounded-full transition-all ${
                            i === index
                                ? "w-6 bg-green-700"
                                : "w-2 bg-slate-300"
                        }`}
                    />
                ))}
            </div>
        </div>
    )
}

export default FloorList
