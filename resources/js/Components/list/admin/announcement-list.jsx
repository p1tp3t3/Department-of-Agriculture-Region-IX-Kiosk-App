import { useConfirm } from "@/context-provider/confirmation-context"
import ListContext from "@/context-provider/list-context"
import { useToast } from "@/context-provider/output-toast-context"
import { APICall } from "@/helpers/api-caller"
import {
    Megaphone,
    Trash2,
    ChevronLeft,
    ChevronRight,
    CheckSquare,
    X,
} from "lucide-react"
import { useContext, useEffect, useMemo, useState } from "react"

const AnnouncementList = ({ list = [] }) => {
    const [currentPage, setCurrentPage] = useState(1)
    const [selectMode, setSelectMode] = useState(false)
    const [selected, setSelected] = useState([])
    const itemsPerPage = 10

    const { showConfirm } = useConfirm()
    const { showToast } = useToast()
    const { setter } = useContext(ListContext)

    const totalPages = Math.ceil(list.length / itemsPerPage)

    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages)
        }
        if (list.length === 0) {
            setCurrentPage(1)
            setSelected([])
        }
    }, [list.length, currentPage, totalPages])

    const paginatedList = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        const end = start + itemsPerPage
        return list.slice(start, end)
    }, [list, currentPage])

    const goToPage = (page) => {
        if (page < 1 || page > totalPages) return
        setCurrentPage(page)
    }

    const toggleSelectMode = () => {
        setSelectMode((prev) => !prev)
        setSelected([])
    }

    const toggleSelect = (id) => {
        setSelected((prev) =>
            prev.includes(id)
                ? prev.filter((e) => e !== id)
                : [...prev, id]
        )
    }

    const pageIds = paginatedList.map((e) => e.id)
    const isAllPageSelected =
        pageIds.length > 0 && pageIds.every((id) => selected.includes(id))

    const toggleSelectAll = () => {
        if (isAllPageSelected) {
            setSelected((prev) => prev.filter((id) => !pageIds.includes(id)))
        } else {
            setSelected((prev) => [...new Set([...prev, ...pageIds])])
        }
    }

    const handleBulkDelete = () => {
        if (selected.length === 0) return

        showConfirm({
            title: "Delete Selected Announcements",
            message: `${selected.length} selected announcement(s) will be deleted permanently. Are you sure?`,
            onProceed: ({ done, setLoading }) => {
                setLoading(true)
                new APICall({
                    link: "/announcement/delete/bulk",
                    method: "POST",
                    data: { ids: selected },
                    setter: (e) => setter(e.list),
                    onSuccess: () => {
                        showToast("Selected Announcements Have Been Deleted Successfully", "success")
                        setSelected([])
                        setSelectMode(false)
                        setLoading(false)
                        done()
                    },
                    onError: () => {
                        showToast("There Was An Error While Deleting Selected Announcements", "error")
                        setLoading(false)
                        done()
                    }
                }).fetch()
            },
        })
    }

    return (
        <section className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
            {list.length > 0 && (
                <div className="flex items-center justify-end px-6 py-4 border-b bg-slate-50">
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={toggleSelectMode}
                            className={`px-3 py-2 rounded-md border text-sm flex items-center gap-2 transition ${
                                selectMode
                                    ? "border-red-200 text-red-600 hover:bg-red-50"
                                    : "border-slate-300 text-slate-700 hover:bg-slate-100"
                            }`}
                        >
                            {selectMode ? <X size={16} /> : <CheckSquare size={16} />}
                            {selectMode ? "Cancel Selection" : "Select"}
                        </button>

                        {selectMode && (
                            <>
                                <button
                                    type="button"
                                    onClick={toggleSelectAll}
                                    className="px-3 py-2 rounded-md border border-slate-300 text-sm text-slate-700 hover:bg-slate-100 transition"
                                >
                                    {isAllPageSelected ? "Unselect Page" : "Select Page"}
                                </button>

                                <button
                                    type="button"
                                    onClick={handleBulkDelete}
                                    disabled={selected.length === 0}
                                    className="px-3 py-2 rounded-md border border-red-200 text-sm text-red-600 hover:bg-red-50 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                >
                                    <Trash2 size={16} />
                                    Delete Selected ({selected.length})
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}

            <div className="divide-y">
                {paginatedList.length ? (
                    paginatedList.map((item) => (
                        <Row
                            key={item.id}
                            data={item}
                            selectMode={selectMode}
                            selected={selected}
                            toggleSelect={toggleSelect}
                        />
                    ))
                ) : (
                    <div className="px-6 py-8 text-center text-sm text-slate-500">
                        No announcements found
                    </div>
                )}
            </div>

            {list.length > 0 && (
                <div className="flex items-center justify-between px-6 py-4 border-t bg-slate-50">
                    <p className="text-sm text-slate-500">
                        Showing{" "}
                        <span className="font-medium text-slate-700">
                            {(currentPage - 1) * itemsPerPage + 1}
                        </span>{" "}
                        to{" "}
                        <span className="font-medium text-slate-700">
                            {Math.min(currentPage * itemsPerPage, list.length)}
                        </span>{" "}
                        of <span className="font-medium text-slate-700">{list.length}</span>
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => goToPage(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="p-2 rounded-md border border-slate-300 text-slate-600 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft size={16} />
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <button
                                key={page}
                                onClick={() => goToPage(page)}
                                className={`px-3 py-1.5 rounded-md text-sm border transition ${
                                    currentPage === page
                                        ? "bg-slate-800 text-white border-slate-800"
                                        : "border-slate-300 text-slate-700 hover:bg-slate-100"
                                }`}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            onClick={() => goToPage(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="p-2 rounded-md border border-slate-300 text-slate-600 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            )}
        </section>
    )
}

const Row = ({ data, selectMode, selected, toggleSelect }) => {
    const { showConfirm } = useConfirm(),
        { showToast } = useToast(),
        { setter } = useContext(ListContext)

    const handleDelete = () => {
        showConfirm({
            title: `Delete ${data.title}`,
            message:
                "This announcement will be deleted permanently. Are you sure?",
            onProceed: ({ done, setLoading }) => {
                setLoading(true)
                new APICall({
                    link: '/announcement/delete',
                    method: 'POST',
                    data: { id: data.id },
                    setter: (e) => setter(e.list),
                    onSuccess: () => {
                        showToast('Selected Anouncement Has Been Deleted Successfully', 'success')
                        setLoading(false)
                        done()
                    },
                    onError: () => {
                        showToast('There Was An Error While Deleting Selected Announcement', 'error')
                        setLoading(false)
                        done()
                    }
                }).fetch()
            },
        })
    }

    return (
        <div className="flex items-center justify-between gap-6 px-6 py-4">
            <div className="flex items-start gap-3">
                {selectMode && (
                    <div className="pt-1">
                        <input
                            type="checkbox"
                            checked={selected.includes(data.id)}
                            onChange={() => toggleSelect(data.id)}
                            className="w-4 h-4"
                        />
                    </div>
                )}

                <div className="grid gap-2">
                    <div>
                        <h3 className="font-semibold text-slate-800 text-lg flex gap-2 items-center">
                            <Megaphone /> <span>{data.title}</span>
                        </h3>
                        <p className="text-slate-600 text-[0.8em] line-clamp-2">
                            {data.created_at}
                        </p>
                    </div>
                    <div>
                        <p className="text-slate-600 mt-1 text-[0.9em] line-clamp-2">
                            {data.description}
                        </p>
                    </div>
                </div>
            </div>

            {!selectMode &&
            <div className="flex gap-2">
                <button
                    className="p-2 rounded-md border border-slate-300 hover:bg-red-50 hover:border-red-400 transition"
                    title="Delete"
                    onClick={handleDelete}
                >
                    <Trash2 className="w-4 h-4 text-red-600" />
                </button>
            </div>}
        </div>
    )
}

export default AnnouncementList