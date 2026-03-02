import NormalBtn from "@/Components/button/normal-btn"
import SearchBar from "@/Components/input/search-bar"
import FAQList from "@/Components/list/admin/faq-list"
import AddFAQModal from "@/Components/modal/submit/add/add-faq-modal"
import { ListProvider } from "@/context-provider/list-context"
import AuthLayout from "@/Layouts/auth-layout"
import { Plus } from "lucide-react"
import { useState } from "react"


const AdminFAQ = (props) => {

    const [addFAQModal, openAddFAQModal] = useState(false),
          [faq_list, setFaqList] = useState(props.faq_list)


    return (
        <>
        <AuthLayout>
            <AddFAQModal
                open={addFAQModal}
                onClose={() => openAddFAQModal(!addFAQModal)}
                setter={setFaqList}
            />
            <div className="grid gap-6">
                <div>
                    <h1 className="text-2xl font-semibold">Manage FAQs</h1>
                </div>
                <div className="grid gap-5">
                    <div className="flex justify-between">
                        <div className="w-[35rem]">
                            <SearchBar placeholder="Search Question" />
                        </div>
                        <div className="flex-shrink-0">
                            <NormalBtn onClick={() => openAddFAQModal(!addFAQModal)}>
                               <Plus /> New FAQ
                            </NormalBtn>
                        </div>
                    </div>
                    <div>
                        <ListProvider setter={setFaqList}>
                            <FAQList list={faq_list} />
                        </ListProvider>
                    </div>
                </div>
            </div>
        </AuthLayout>
        </>
    )
}

export default AdminFAQ