import { useConfirm } from "@/context-provider/confirmation-context"
import ListContext from "@/context-provider/list-context"
import { useToast } from "@/context-provider/output-toast-context"
import { APICall } from "@/helpers/api-caller"
import { Pencil, Trash2 } from "lucide-react"
import { useContext } from "react"

/* ================= SAMPLE DATA ================= */
const mockOrgCharts = [
    {
        id: 1,
        title: "Office of the Regional Director",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a",
    },
    {
        id: 2,
        title: "Administrative Services Division",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a",
    },
    {
        id: 3,
        title: "Field Operations Division",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a",
    },
    {
        id: 4,
        title: "Planning & Monitoring Division",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a",
    },
    {
        id: 5,
        title: "Regulatory Division",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a",
    },
]


const OrganizationalChartList = ({ list = mockOrgCharts }) => {
    return (
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {list.map((item) => (
                <Card key={item.id} data={item} />
            ))}
        </section>
    )
}

const Card = ({ data }) => {
    const { showConfirm } = useConfirm()
    const { showToast } = useToast()
    const { setter } = useContext(ListContext)

    const handleDelete = () => {
        showConfirm({
            title: 'Delete ' + data.name,
            message: `The Selected Organizational Chart Will Be Deleted. Are You Sure You Want To Delete It?`,
            onProceed: ({done, setLoading}) => {
                setLoading(true)
                new APICall({
                    link: '/organizational-chart/delete',
                    method: 'POST',
                    data: { id: data.id },
                    setter: (e) => setter(e.list),
                    onSuccess: () => {
                        showToast(`Selected Organizational Chart Has Been Deleted Successfully`, 'success')
                        setLoading(false)
                        done()
                    },
                    onError: () => {
                        showToast('There Was An Error While Deleting Selected Organizational Chart', 'error')
                        setLoading(false)
                        done()
                    },
                }).fetch()
            }
        })
    }
    return (
        <div className="bg-white border border-slate-200 rounded-md shadow-sm transition overflow-hidden">
            
            {/* Image */}
            <div className="h-[14rem] bg-slate-100 overflow-hidden">
                <img
                    src={`/images/org-chart/${data.picture}`}
                    alt={data.name}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Content */}
            <div className="px-5 py-4 space-y-4">
                <h3 className="text-md text-center font-semibold">
                    {data.name}
                </h3>
                <p className="text-[0.8em]">{data.created_at}</p>

                <div className="flex justify-end gap-2">
                    <div className="flex gap-2 items-center">
                        <button
                            className="flex items-center gap-1 px-3 py-1.5 text-sm rounded-md
                                    bg-blue-50 text-blue-700 hover:bg-blue-100 transition"
                        >
                            <Pencil className="w-4 h-4" />
                        </button>

                        <button
                            onClick={handleDelete}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm rounded-md
                                    bg-red-50 text-red-700 hover:bg-red-100 transition"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OrganizationalChartList
