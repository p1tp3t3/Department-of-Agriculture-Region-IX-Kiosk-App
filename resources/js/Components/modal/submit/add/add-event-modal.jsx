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

    const initialData = {
        name: '',
        date: '',
        formatted_date: '',
        month: '',
        time_start: '',
        date_time_end: '',
        description: ''
    }

    const [data, setData] = useState(initialData)

    useEffect(() => {
        if (props.date != '') {
            const yyyy = props.date.getFullYear()
            const mm = String(props.date.getMonth() + 1).padStart(2, "0")
            const dd = String(props.date.getDate()).padStart(2, "0")

            setData((prev) => ({
                ...prev,
                month: `${yyyy}-${mm}`,
                date: new Date(`${yyyy}-${mm}-${dd}`),
                formatted_date: `${yyyy}-${mm}-${dd}`
            }))
            setDate(props.date.toLocaleDateString())
        }
    }, [props.date])

    const resetForm = () => {
        if (props.date != '') {
            const yyyy = props.date.getFullYear()
            const mm = String(props.date.getMonth() + 1).padStart(2, "0")
            const dd = String(props.date.getDate()).padStart(2, "0")

            setData({
                ...initialData,
                month: `${yyyy}-${mm}`,
                date: new Date(`${yyyy}-${mm}-${dd}`),
                formatted_date: `${yyyy}-${mm}-${dd}`
            })
            setDate(props.date.toLocaleDateString())
        } else {
            setData(initialData)
            setDate('')
        }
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

        formData.append(
            'date_time_start',
            formData.get('formatted_date') + 'T' + formData.get('time_start')
        )

        setSubmit(true)

        new APICall({
            link: '/event/add',
            method: 'POST',
            setter: (e) => props.setter(e.list),
            data: formData,
            onSuccess: () => {
                showToast('New Event Has Been Created Successfully', 'success')
                setSubmit(false)
                resetForm()
                props.onClose(!props.open)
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
            onClose={() => props.onClose(!props.open)}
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
                            val={data.name}
                        />
                        <TextField
                            label="Time Starts"
                            name="time_start"
                            type="time"
                            onChange={(e) => change(e, setData)}
                            val={data.time_start}
                        />
                        <TextField
                            label="Date Time End"
                            name="date_time_end"
                            type="datetime-local"
                            onChange={(e) => change(e, setData)}
                            val={data.date_time_end}
                        />
                        <TextArea
                            label="Description"
                            plc='This is the description about the event'
                            name="description"
                            rows={6}
                            onChange={(e) => change(e, setData)}
                            val={data.description}
                        />
                        <LoaderBtn label='Create' variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default AddEventModal