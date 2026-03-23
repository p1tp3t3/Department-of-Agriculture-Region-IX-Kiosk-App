import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import TextArea from "@/Components/input/textarea"
import LoaderBtn from "@/Components/button/loader-btn"
import { useEffect, useState } from "react"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"

const EditNewsModal = (props) => {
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

    useEffect(() => {
        if (props.open && props.prevData) {
            setData({
                title: props.prevData.title || '',
                picture: null,
                description: props.prevData.short_description || '',
                url: props.prevData.url || ''
            })
            setFormKey((prev) => prev + 1)
        }
    }, [props.open, props.prevData])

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

        formData.append('id', props.prevData?.id)

        setSubmit(true)

        new APICall({
            link: '/news/update',
            data: formData,
            method: 'POST',
            setter: (e) => props.setter(e.list),
            onSuccess: success,
            onError: error
        }).fetch()
    }

    const success = () => {
        showToast('Selected News Update Has Been Updated Successfully', 'success')
        setSubmit(false)
        resetForm()
        props.onClose(!props.open)
    }

    const error = () => {
        showToast('There Was An Error While Updating Selected News Update', 'error')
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
            title={`Edit News Update '${props.prevData?.title}'`}
            modaClassName="w-[40rem]"
        >
            <div>
                <form onSubmit={handleSubmit} key={formKey}>
                    <div className="grid gap-3">
                        <TextField
                            type="file"
                            label="Picture"
                            name="picture"
                            onChange={handleChange}
                            required={false}
                        />

                        <TextArea
                            label="Description"
                            name="description"
                            plc="This is about the news"
                            onChange={handleChange}
                            val={data.description}
                            rows={8}
                        />

                        <TextField
                            label="U.R.L"
                            name="url"
                            plc="https://www.news.com/article/1"
                            onChange={handleChange}
                            val={data.url}
                        />

                        <LoaderBtn label="Save Changes" variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default EditNewsModal