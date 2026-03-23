import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import TextArea from "@/Components/input/textarea"
import LoaderBtn from "@/Components/button/loader-btn"
import { useEffect, useState } from "react"
import { change } from "@/helpers/function"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"

const EditEventModal = (props) => {
    const [submit, setSubmit] = useState(false)
    const { showToast } = useToast()

    const [data, setData] = useState({
        name: '',
        date: '',
        date_time_start: '',
        date_time_end: '',
        description: ''
    })

    useEffect(() => {
        if(props.open) {
            const yyyy = props.data.get_date.getFullYear();
            const mm = String(props.data.get_date.getMonth() + 1).padStart(2, "0");
            setData((prev) => ({
                ...prev,
                name: props.data.title,
                date: props.data.get_date,
                month: `${yyyy}-${mm}`,
                date_time_start: props.data.raw_date_time_start,
                date_time_end: props.data.raw_date_time_end,
                description: props.data.content,
                id: props.data.id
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
            link: '/event/update',
            method: 'POST',
            setter: (e) => props.setter(e.list),
            data: formData,
            onSuccess: () => {
                showToast('Selected Event Has Been Updated Successfully', 'success')
                setSubmit(false)
                props.onClose(!props.open)
            },
            onError: () => {
                showToast('There Was An Error While Updating Selected Event', 'error')
                setSubmit(false)
            },
        }).fetch()
    }

    return (
        <ModalUp
            open={props.open}
            onClose={() => props.onClose(!props.open)}
            modaClassName="w-[35rem]"
            title={`Edit Event '${props.data?.title}'`}
        >
            <div>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-5">
                        <TextField
                            label="Event Name"
                            name="name"
                            val={data.name}
                            onChange={(e) => change(e, setData)}
                        />
                        <TextField
                            label="Date Time Starts"
                            name="date_time_start"
                            type="datetime-local"
                            val={data.date_time_start}
                            onChange={(e) => change(e, setData)}
                        />
                        <TextField
                            label="Date Time End"
                            name="date_time_end"
                            type="datetime-local"
                            val={data.date_time_end}
                            onChange={(e) => change(e, setData)}
                        />
                        <TextArea
                            label="Description"
                            plc='This is the description about the event'
                            name="description"
                            val={data.description}
                            rows={8}
                            onChange={(e) => change(e, setData)}
                        />
                        <LoaderBtn label='Save Changes' variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default EditEventModal