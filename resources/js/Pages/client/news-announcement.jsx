import AnnouncementList from "@/Components/list/client/announcement-list"
import NewsList from "@/Components/list/client/news-list"
import ViewClientNewsModal from "@/Components/modal/view/view-client-news-modal"
import { ListProvider } from "@/context-provider/list-context"
import OverviewLayout from "@/Layouts/overview-layout"
import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"

const NewsAnnouncement = (props) => {
    const [tab, setTab] = useState('news')

    const tabList = [
        ['News', 'news'], 
        ['Announcements', 'announcements']
    ]
    console.log(props.news_list)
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
        </OverviewLayout>
    )
}


const News = ({ list = [] }) => {
    const [viewNewsModal, openViewNewsModal] = useState(false),
          [src, setSrc] = useState('')
    
    const showModal = (src) => {
        const width = screen.availWidth
        const height = screen.availHeight

        window.open(`https://zampen.da.gov.ph/?page_id=563`, 'oauth-like-window',
        `
            width=${width},
            height=${height},
            top=100,
            left=100,
            resizable=no,
            scrollbars=yes,
            toolbar=no,
            menubar=no,
            location=no,
            status=no
        `)
        //openViewNewsModal(true)
        //setSrc(`https://zampen.da.gov.ph/?page_id=563`)
    }
    return (
        <div>
            <ViewClientNewsModal
                open={viewNewsModal}
                onClose={() => openViewNewsModal(!viewNewsModal)}
                src={src}
            />
            <ListProvider viewInfo={showModal}>
                <NewsList list={list} />
            </ListProvider>
        </div>
    )
}

const Announcements = ({ list }) => {
    return (
        <div>
            <AnnouncementList list={list} />
        </div>
    )
}

export default NewsAnnouncement