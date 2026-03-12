import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import TextArea from "@/Components/input/textarea"
import LoaderBtn from "@/Components/button/loader-btn"
import { useEffect, useState } from "react"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"


const EditNewsModal = (props) => {
    const [submit, setSubmit] = useState(false)
    const { showToast } = useToast()
    const [data, setData] = useState({
        title: '',
        picture: null,
        description: '',
        url: ''
    })

    useEffect(() => {
        if(props.open) {
            setData((prev) => ({
                ...prev,
                description: props.prevData.short_description,
                url: props.prevData.url
            }))
        }
    }, [props.open])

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
            link: '/news/add',
            data: formData,
            method: 'POST',
            setter: (e) => props.setter(e.list),
            onSuccess: success,
            onError: error
        }).fetch()
    }

    const success = () => {
        showToast('New Service Has Been Created Successfully', 'success')
        setSubmit(false)
    }
    const error = (e) => {
        showToast('There Was An Error While Creating New Service', 'error')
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
            title={`Edit News Update '${props.prevData?.title}'`}
            modaClassName="w-[40rem]"
        >
            <div>
                <form onSubmit={handleSubmit}>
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