import { ListProvider } from "@/context-provider/list-context"
import AuthLayout from "@/Layouts/auth-layout"
import { useEffect, useState } from "react"
import MessageList from "@/Components/list/admin/message-list"
import { APICall } from "@/helpers/api-caller"

const AdminFeedback = (props) => {
    const [message_list, setMessageList] = useState(props.message_list),
          [tab, setTab] = useState('new'),
          [click, setClick] = useState(false)

    const tabList = [
        ['New Messages', 'new'], 
        ['Already Replied', 'reply']
    ]
    
    useEffect(() => {
        
        if(!click) return

        new APICall({
            link: `/messages/list/${tab}`,
            method: 'GET',
            setter: (e) => setMessageList(e)
        }).fetch()
    }, [tab])

    return (
        <AuthLayout>
            <div className="grid gap-6">
                <div>
                    <h1 className="text-2xl font-semibold">Manage Clients' Messages</h1>
                </div>
                <div className="flex gap-2 border-b border-gray-200">
                    {tabList.map((e, i) =>
                    <button
                        onClick={() => {
                            setTab(e[1]);
                            setClick(true)
                        }}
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
                <div>
                    <ListProvider setter={setMessageList}>
                        <MessageList list={message_list} type={tab} />
                    </ListProvider>
                </div>
            </div>
        </AuthLayout>
    )
}

export default AdminFeedback