import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import LoaderBtn from "@/Components/button/loader-btn"
import TextArea from "@/Components/input/textarea"
import RadioButton from "@/Components/input/radio"
import { useState } from "react"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"

const AddServiceModal = (props) => {

    const { showToast } = useToast()
    const [submit, setSubmit] = useState(false)
    const [data, setData] = useState({
        name: '',
        type: 'internal',
        description: '',
        file: null,
    })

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

        if(!submit) {
            setSubmit(true)
            
            new APICall({
                link: '/service/add',
                data: formData,
                onSuccess: success,
                onError: error,
            })
            .send()
        }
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
            title='Add New Service'
            modaClassName="w-[35rem]"
        >
            <div>
                <form action="">
                    <div className="grid gap-5">
                        <div className="grid gap-3">
                            <TextField
                                label="Service Name"
                                plc="E.g. Document Processing"
                                onChange={handleChange}
                                val={data.name}
                                name='name'
                            />
                            <RadioButton
                                label="Service Type"
                                list={[
                                    { value: "internal", label: "Internal" },
                                    { value: "external", label: "External" }
                                ]}
                                name="type"
                                onChange={handleChange}
                                val={data.type}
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
                            />
                        </div>
                        <LoaderBtn label='Create' variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default AddServiceModal