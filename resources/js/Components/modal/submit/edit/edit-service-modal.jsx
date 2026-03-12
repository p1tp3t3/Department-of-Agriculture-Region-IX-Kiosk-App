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
    const [data, setData] = useState({
        name: '',
        department: '',
        description: '',
        file: null,
    })

    useEffect(() => {
        console.log(props.prevData)
        if(!props.open) {
            props.setData(null)
        }else {
            setData((prev) => ({
                ...prev,
                department: props.prevData.department_id,
                description: props.prevData.description,
            }))
        }
    }, [props.open])
    const { showToast } = useToast();

    const handleChange = (e) => {
        const { name, type, value, files } = e.target;
        setData((prev) => ({
            ...prev,
            [name]:
            type === "file"
                ? files?.[0] || null
                : value,
        }));
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const formData = new FormData();
        Object.entries(data).forEach(([key, value]) => {
            if (value !== null && value !== "") {
                formData.append(key, value);
            }
        });
        formData.append('id', props.prevData?.id)
        if(submit) return
        setSubmit(true)

        new APICall({
            link: '/service/update',
            data: formData,
            method: 'POST',
            setter: (e) => props.setter(e.list),
            onSuccess: success,
            onError: error,
        })
        .fetch()
    }

    const success = () => {
        showToast('New Service Has Been Created Successfully', 'success')
        setSubmit(false)
    }
    const error = (e) => {
        showToast('There Was An Error While Creating New Service', 'error')
        setSubmit(false)
    }
    return (
        <ModalUp
            open={props.open}
            onClose={props.onClose}
            title={`Edit Service '${props.prevData?.name}'`}
            modaClassName="w-[35rem]"
        >
            <div>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-5">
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
                                label="Service PDF File"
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