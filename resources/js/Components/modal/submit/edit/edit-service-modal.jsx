import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import LoaderBtn from "@/Components/button/loader-btn"
import TextArea from "@/Components/input/textarea"
import DropdownField from '@/Components/input/dropdown'
import { useEffect, useState } from "react"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"

const EditServiceModal = (props) => {
    const [submit, setSubmit] = useState(false)
    const [formKey, setFormKey] = useState(0)

    const initialData = {
        name: '',
        department: '',
        description: '',
        file: null,
    }

    const [data, setData] = useState(initialData)
    const { showToast } = useToast()

    useEffect(() => {
        if (!props.open) {
            props.setData(null)
            return
        }

        console.log(props.prevData)

        if (props.open && props.prevData) {
            setData({
                name: props.prevData.name || '',
                department: props.prevData.department_id || '',
                description: props.prevData.description || '',
                file: null,
            })
            setFormKey((prev) => prev + 1)
        }
    }, [props.open, props.prevData])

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
            link: '/service/update',
            data: formData,
            method: 'POST',
            setter: (e) => props.setter(e.list),
            onSuccess: success,
            onError: error,
        }).fetch()
    }

    const success = () => {
        showToast('Service Has Been Updated Successfully', 'success')
        setSubmit(false)
        resetForm()
        props.onClose(!props.open)
    }

    const error = () => {
        showToast('There Was An Error While Updating Service', 'error')
        setSubmit(false)
    }

    return (
        <ModalUp
            open={props.open}
            onClose={() => props.onClose(!props.open)}
            title={`Edit Service '${props.prevData?.name}'`}
            modaClassName="w-[35rem]"
        >
            <div>
                <form onSubmit={handleSubmit} key={formKey}>
                    <div className="grid gap-5">
                        <TextField
                            label="Service Name"
                            plc="E.g. Document Processing"
                            onChange={handleChange}
                            val={data.name}
                            name='name'
                        />
                        <div className="grid gap-3">
                            <DropdownField
                                def='Select Department'
                                name="department"
                                onChange={handleChange}
                                list={props.departments}
                                val={data.department}
                            />

                            <TextArea
                                label="Description"
                                plc="Brief description about this service"
                                rows={6}
                                onChange={handleChange}
                                val={data.description}
                                name='description'
                            />

                            <TextField
                                label="Citizen's Charter PDF File / Image File"
                                type="file"
                                onChange={handleChange}
                                name='file'
                                required={false}
                            />
                        </div>

                        <LoaderBtn label='Save Changes' variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default EditServiceModal