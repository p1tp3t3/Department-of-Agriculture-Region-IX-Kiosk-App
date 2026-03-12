import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import LoaderBtn from "@/Components/button/loader-btn"
import TextArea from "@/Components/input/textarea"
import { useState } from "react"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"

const AddFacilityModal = (props) => {
    const { showToast } = useToast()
    const [submit, setSubmit] = useState(false)
    const [formKey, setFormKey] = useState(0)

    const initialData = {
        name: '',
        building_id: props.building_id,
        floor_id: props.floor_id,
        picture: '',
        description: ''
    }

    const [data, setData] = useState(initialData)

    const resetForm = () => {
        setData({
            name: '',
            building_id: props.building_id,
            floor_id: props.floor_id,
            picture: '',
            description: ''
        })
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
            link: '/floor-directory/facility/add',
            data: formData,
            method: 'POST',
            setter: (e) => props.setter(e.list),
            onSuccess: () => {
                showToast('New Facility Has Been Created Successfully', 'success')
                setSubmit(false)
                resetForm()
                props.onClose(!props.open)
            },
            onError: () => {
                showToast('There Was An Error While Creating New Facility', 'error')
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
            title='Add New Facility'
            open={props.open}
            onClose={() => props.onClose(!props.open)}
            modaClassName="w-[40rem]"
        >
            <div>
                <form onSubmit={handleSubmit} key={formKey}>
                    <div className="grid gap-5">
                        <TextField
                            label="Facility Name"
                            plc="I.T Department"
                            name="name"
                            val={data.name}
                            onChange={handleChange}
                        />
                        <TextField
                            label="Facility Picture"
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
                        <LoaderBtn label='Create' variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default AddFacilityModal