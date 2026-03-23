import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import LoaderBtn from "@/Components/button/loader-btn"
import TextArea from "@/Components/input/textarea"
import { useState } from "react"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"
import PictureFileInputList from "@/Components/input/picture-file-input-list"

const AddFacilityModal = (props) => {
    const { showToast } = useToast()
    const [submit, setSubmit] = useState(false)
    const [formKey, setFormKey] = useState(0)

    const initialData = {
        name: '',
        building_id: props.building_id,
        floor_id: props.floor_id,
        picture: '',
        description: '',
        location: []
    }

    const [data, setData] = useState(initialData)
    const [images, setImages] = useState([])

    const resetForm = () => {
        setData({
            name: '',
            building_id: props.building_id,
            floor_id: props.floor_id,
            picture: '',
            description: '',
            location: []
        })
        setFormKey((prev) => prev + 1)
        setImages([])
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
        images.forEach((e, i) => formData.append(`location[${i}]`, e))
        console.log(formData.get('location'))

        setSubmit(true)

        new APICall({
            link: '/floor-directory/facility/add',
            data: formData,
            method: 'POST',
            setter: (e) => props.setter(e.list),
            onSuccess: () => {
                showToast('New Office Has Been Created Successfully', 'success')
                setSubmit(false)
                resetForm()
                props.onClose(!props.open)
            },
            onError: () => {
                showToast('There Was An Error While Creating New Office', 'error')
                setSubmit(false)
            },
        }).fetch()
    }

    const handleChange = (e) => {
        const { name, type, value, checked, files } = e.target

        setData((prev) => ({
            ...prev,
            [name]:
                type === "checkbox"
                    ? checked
                    : type === "file"
                    ? files?.[0] || null
                    : value,
        }))
    }

    return (
        <ModalUp
            title='Add New Office'
            open={props.open}
            onClose={() => props.onClose(!props.open)}
            modaClassName="w-[40rem]"
        >
            <div>
                <form onSubmit={handleSubmit} key={formKey}>
                    <div className="grid gap-5">
                        <TextField
                            label="Office Name"
                            plc="I.T Department"
                            name="name"
                            val={data.name}
                            onChange={handleChange}
                        />
                        <TextField
                            label="Office Picture"
                            type="file"
                            name="picture"
                            onChange={handleChange}
                        />
                        <TextArea
                            label="Description (Optional)"
                            plc="This is about this facility"
                            name="description"
                            rows={8}
                            val={data.description}
                            onChange={handleChange}
                        />
                        <PictureFileInputList
                            value={images}
                            onChange={setImages}
                            name="location"
                            label="Office Location Pictures"
                        />
                        <LoaderBtn label='Create' variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default AddFacilityModal