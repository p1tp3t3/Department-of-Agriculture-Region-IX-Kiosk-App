import AuthLayout from "@/Layouts/auth-layout"
import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import SearchBar from "@/Components/input/search-bar"
import NormalBtn from "@/Components/button/normal-btn"
import { Plus } from "lucide-react"
import NewsList from "@/Components/list/admin/news-list"
import AnnouncementList from "@/Components/list/admin/announcement-list"
import AddAnnouncementModal from "@/Components/modal/submit/add/add-announcement-modal"
import AddNewsModal from "@/Components/modal/submit/add/add-news-modal"


const AdminNewsAnnouncements = (props) => {
    const [tab, setTab] = useState('news')

    const tabList = [
        ['News', 'news'], 
        ['Announcements', 'announcements']
    ]

    return (
        <AuthLayout>
            <div className="grid gap-6">
                <div>
                    <h1 className="text-2xl font-semibold">Manage News and Announcements</h1>
                </div>
                <div className="flex gap-2 border-b border-gray-200">
                    {tabList.map((e, i) =>
                    <button
                        onClick={() => setTab(e[1])}
                        key={i}
                        className={`
                        px-4 py-2 text-sm font-medium border-b-2 transition
                        ${
                            tab === e[1]
                            ? "border-green-600 text-green-700"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                        }
                        `}
                    >
                        {e[0]}
                    </button>
                    )}
                </div>
                <AnimatePresence mode="wait">
                    {tab === "news" && (
                    <motion.div
                        key="news"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="grid gap-5"
                    >
                        <News list={props.news_list} />
                    </motion.div>)}
                    {tab === "announcements" && (
                    <motion.div
                        key="announcements"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="grid gap-5"
                    >
                        <Announcements list={props.announcement_list} />
                    </motion.div>)}
                </AnimatePresence>
            </div>
        </AuthLayout>
    )
}

const News = ({ list }) => {
    const [addNewsModal, openAddNewsModal] = useState(false)
    return (
        <div className="grid gap-5">
            <AddNewsModal
                open={addNewsModal}
                onClose={() => openAddNewsModal(!addNewsModal)}
            />
            <div className="flex justify-between">
                <div className="w-[25rem]">
                    <SearchBar />
                </div>
                <div className="flex-shrink-0">
                    <NormalBtn
                        onClick={() => openAddNewsModal(true) }
                    >
                        <Plus /> New
                    </NormalBtn>
                </div>
            </div>
            <div>
                <NewsList list={list} />
            </div>
        </div>
    )
}

const Announcements = ({ list }) => {
    const [addAnnouncementModal, openAddAnnouncementModal] = useState(false)
    return (
        <div className="grid gap-5">
            <AddAnnouncementModal
                open={addAnnouncementModal}
                onClose={() => openAddAnnouncementModal(!addAnnouncementModal)}
            />
            <div className="flex justify-between">
                <div className="w-[25rem]">
                    <SearchBar />
                </div>
                <div className="flex-shrink-0">
                    <NormalBtn
                        onClick={() => openAddAnnouncementModal(true) }
                    >
                        <Plus /> New Announcement
                    </NormalBtn>
                </div>
            </div>
            <div>
                <AnnouncementList list={list} />
            </div>
        </div>
    )
}

export default AdminNewsAnnouncements