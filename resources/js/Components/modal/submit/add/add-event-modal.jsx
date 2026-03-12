import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import TextArea from "@/Components/input/textarea"
import LoaderBtn from "@/Components/button/loader-btn"
import { useEffect, useState } from "react"
import { change } from "@/helpers/function"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"

const AddEventModal = (props) => {
    const [submit, setSubmit] = useState(false),
          [date, setDate] = useState('')

    const { showToast } = useToast()

    const [data, setData] = useState({
        name: '',
        date: '',
        formatted_date: '',
        month: '',
        time_start: '',
        date_time_end: '',
        description: ''
    })

    useEffect(() => {
        if(props.date != '') {
            const yyyy = props.date.getFullYear();
            const mm = String(props.date.getMonth() + 1).padStart(2, "0");
            const dd = String(props.date.getDate()).padStart(2, "0");

            setData((prev) => ({ ...prev, month: `${yyyy}-${mm}`, date: new Date(`${yyyy}-${mm}-${dd}`), formatted_date:  `${yyyy}-${mm}-${dd}`}))
            setDate(props.date.toLocaleDateString())
        }
    }, [props.date])

    const handleSubmit = (e) => {
        e.preventDefault()
        const formData = new FormData()
        Object.entries(data).forEach(([key, value]) => {
            if (value !== null && value !== "") {
                formData.append(key, value);
            }
        });

        formData.append('date_time_start', formData.get('formatted_date') + 'T' + formData.get('time_start'))
        if(submit) return

        setSubmit(true)
        new APICall({
            link: '/event/add',
            method: 'POST',
            setter: (e) => props.setter(e.list),
            data: formData,
            onSuccess: () => {
                showToast('New Event Has Been Created Successfully', 'success')
                setSubmit(false)
            },
            onError: () => {
                showToast('There Was An Error While Creating New Event', 'error')
                setSubmit(false)
            },
        }).fetch()
    }

    return (
        <ModalUp
            open={props.open}
            onClose={props.onClose}
            modaClassName="w-[35rem]"
            title={'Add New Event For ' + date}
        >
            <div>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-5">
                        <TextField
                            label="Event Name"
                            plc='National Agriculture Day'
                            name="name"
                            onChange={(e) => change(e, setData)}
                        />
                        <TextField
                            label="Time Starts"
                            name="time_start"
                            type="time"
                            onChange={(e) => change(e, setData)}
                        />
                        <TextField
                            label="Date Time End"
                            name="date_time_end"
                            type="datetime-local"
                            onChange={(e) => change(e, setData)}
                        />
                        <TextArea
                            label="Description"
                            plc='This is the description about the event'
                            name="description"
                            rows={6}
                            onChange={(e) => change(e, setData)}
                        />
                        <LoaderBtn label='Create' variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default AddEventModal