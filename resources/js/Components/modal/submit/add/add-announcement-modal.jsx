import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import TextArea from "@/Components/input/textarea"
import LoaderBtn from "@/Components/button/loader-btn"
import { useState } from "react"
import { change } from "@/helpers/function"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"

const AddAnnouncementModal = (props) => {
    const [submit, setSubmit] = useState(false)

    const initialData = {
        title: '',
        description: ''
    }

    const [data, setData] = useState(initialData)
    const { showToast } = useToast()

    const resetForm = () => {
        setData(initialData)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (submit) return

        const formData = new FormData()

        Object.entries(data).forEach(([key, value]) => {
            if (value !== null && value !== "") {
                formData.append(key, value)
            }
        })

        setSubmit(true)

        new APICall({
            link: '/announcement/add',
            data: formData,
            method: 'POST',
            setter: (e) => props.setter(e.list),
            onSuccess: success,
            onError: error
        }).fetch()
    }

    const success = () => {
        showToast('New Announcement Has Been Created Successfully', 'success')
        setSubmit(false)
        resetForm()
        props.onClose(!props.open)
    }

    const error = () => {
        showToast('There Was An Error While Creating New Announcement', 'error')
        setSubmit(false)
    }

    return (
        <ModalUp
            open={props.open}
            onClose={() => props.onClose(!props.open)}
            title='Add New Announcement'
            modaClassName="w-[30rem]"
        >
            <div>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-5">
                        <TextField
                            label="Title"
                            name='title'
                            plc='No Offices Are Available Yet'
                            onChange={(e) => change(e, setData)}
                            val={data.title}
                        />
                        <TextArea
                            label="Description"
                            name='description'
                            plc='This is the description about this announcement'
                            rows={10}
                            onChange={(e) => change(e, setData)}
                            val={data.description}
                        />
                        <LoaderBtn label="Create" variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default AddAnnouncementModal