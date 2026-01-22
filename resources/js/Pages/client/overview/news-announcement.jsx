import AnnouncementList from "@/Components/list/client/announcement-list"
import NewsList from "@/Components/list/client/news-list"
import OverviewLayout from "@/Layouts/overview-layout"
import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"

const NewsAnnouncement = (props) => {
    const [tab, setTab] = useState('news')

    const tabList = [
        ['News', 'news'], 
        ['Announcements', 'announcements']
    ]
    return (
        <OverviewLayout>
            <div className="grid gap-6">
                <div className="flex gap-2 border-b border-gray-200">
                    {tabList.map((e, i) =>
                    <button
                        onClick={() => setTab(e[1])}
                        key={i}
                        className={`
                        px-4 py-2 text-lg font-medium border-b-2 transition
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
                        <News />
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
                        <Announcements />
                    </motion.div>)}
                </AnimatePresence>
            </div>
        </OverviewLayout>
    )
}


const News = () => {
    return (
        <div>
            <NewsList />
        </div>
    )
}

const Announcements = () => {
    return (
        <div>
            <AnnouncementList />
        </div>
    )
}

export default NewsAnnouncement