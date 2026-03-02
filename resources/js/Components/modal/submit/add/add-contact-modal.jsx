import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import LoaderBtn from "@/Components/button/loader-btn"
import { useState } from "react"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"

const AddContactModal = (props) => {
    const [submit, setSubmit] = useState(false)
    const [data, setData] = useState({
        label: '',
        icon: null,
        info: '',
        link: ''
    })
    const { showToast } = useToast()

    const handleSubmit = (e) => {
        e.preventDefault()
        const formData = new FormData()

        Object.entries(data).forEach(([key, value]) => {
            if (value !== null && value !== "") {
                formData.append(key, value);
            }
        });
        if(submit) return

        setSubmit(true)
        new APICall({
            link: '/contact/add',
            method: 'POST',
            data: formData,
            setter: (e) => {},
            onSuccess: success,
            onError: error,
        }).fetch()
    }

    const success = () => {
        showToast('New Contact Has Been Created Successfully', 'success')
        setSubmit(false)
    }
    const error = (e) => {
        showToast('There Was An Error While Creating New Contact', 'error')
        setSubmit(false)
    }
    const handleChange = (e) => {
        const { name, type, value, files } = e.target;

        setData((prev) => ({
            ...prev,
            [name]:
            type === "file"
            ? files?.[0] || null
            : value,
        }));
    };
    return (
        <ModalUp
            open={props.open}
            onClose={props.onClose}
            title='Add New Contact'
            modaClassName="w-[40rem]"
        >
            <div>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-5">
                        <TextField
                            label="Contact Label"
                            name='label'
                            plc='Facebook Page'
                            onChange={handleChange}
                        />
                        <TextField
                            label="Icon (If Any)"
                            name='icon'
                            type="file"
                            required={false}
                            onChange={handleChange}
                        />
                        <TextField
                            label="Contact Info"
                            name='info'
                            plc='D.A-Zampen'
                            onChange={handleChange}
                        />
                        <TextField
                            label="Link (If Any)"
                            name='link'
                            plc='https://www.facebook.com/D.A-Zampen'
                            required={false}
                            onChange={handleChange}
                        />
                        <LoaderBtn label='Create' variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default AddContactModal