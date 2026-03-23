import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import TextArea from "@/Components/input/textarea"
import LoaderBtn from "@/Components/button/loader-btn"
import { useState } from "react"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"

const AddNewsModal = (props) => {
    const [submit, setSubmit] = useState(false)
    const [formKey, setFormKey] = useState(0)
    const { showToast } = useToast()

    const initialData = {
        title: '',
        picture: null,
        description: '',
        url: ''
    }

    const [data, setData] = useState(initialData)

    const resetForm = () => {
        setData(initialData)
        setFormKey((prev) => prev + 1)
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
            link: '/news/add',
            data: formData,
            method: 'POST',
            setter: (e) => props.setter(e.list),
            onSuccess: success,
            onError: error
        }).fetch()
    }

    const success = () => {
        showToast('News Update Has Been Created Successfully', 'success')
        setSubmit(false)
        resetForm()
        props.onClose(!props.open)
    }

    const error = () => {
        showToast('There Was An Error While Creating News Update', 'error')
        setSubmit(false)
    }

    const handleChange = (e) => {
        const { name, type, value, files } = e.target

        setData((prev) => ({
            ...prev,
            [name]:
                type === "file"
                    ? files?.[0] || null
                    : value,
        }))
    }

    return (
        <ModalUp
            open={props.open}
            onClose={() => props.onClose(!props.open)}
            title='Add News Update'
            modaClassName="w-[40rem]"
        >
            <div>
                <form onSubmit={handleSubmit} key={formKey}>
                    <div className="grid gap-3">
                        <TextField
                            label="Title"
                            name="title"
                            plc="New Fertilizer"
                            onChange={handleChange}
                            val={data.title}
                        />
                        <TextField
                            type="file"
                            label="Picture"
                            name="picture"
                            onChange={handleChange}
                        />
                        <TextArea
                            label="Description"
                            name="description"
                            plc="This is about the news"
                            onChange={handleChange}
                            val={data.description}
                        />
                        <TextField
                            label="U.R.L"
                            name="url"
                            plc="https://www.news.com/article/1"
                            onChange={handleChange}
                            val={data.url}
                        />
                        <LoaderBtn label="Create" variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default AddNewsModal