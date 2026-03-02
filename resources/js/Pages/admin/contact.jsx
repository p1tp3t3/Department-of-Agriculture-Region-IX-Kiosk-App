import NormalBtn from "@/Components/button/normal-btn"
import SearchBar from "@/Components/input/search-bar"
import ContactList from "@/Components/list/admin/contact-list"
import AddContactModal from "@/Components/modal/submit/add/add-contact-modal"
import AuthLayout from "@/Layouts/auth-layout"
import { Plus } from "lucide-react"
import { useState } from "react"

const Contact = (props) => {
    const [addContactModal, openAddContactModal] = useState(false)
    return (
        <AuthLayout>
            <AddContactModal
                open={addContactModal}
                onClose={() => openAddContactModal(!addContactModal)}
            />
            <div className="grid gap-6">
                <div>
                    <h1 className="text-2xl font-semibold">Manage Contacts</h1>
                </div>
                <div className="grid gap-5">
                    <div className="flex justify-between">
                        <div className="w-[25rem]">
                            <SearchBar />
                        </div>
                        <div className="flex-shrink-0">
                            <NormalBtn
                                onClick={() => openAddContactModal(true) }
                            >
                                <Plus /> New Contact
                            </NormalBtn>
                        </div>
                    </div>
                    <div>
                        <ContactList list={props.contact_list} />
                    </div>
                </div>
            </div>
        </AuthLayout>
    )
}

export default Contact