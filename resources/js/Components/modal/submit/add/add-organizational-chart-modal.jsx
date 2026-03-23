import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import LoaderBtn from "@/Components/button/loader-btn"
import { useState, useRef } from "react"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"

const AddOrganizationalChartModal = (props) => {
    const [submit, setSubmit] = useState(false)
    const formRef = useRef(null)

    const [data, setData] = useState({
        title: '',
        chart: null
    })

    const { showToast } = useToast()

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
            link: '/organizational-chart/add',
            data: formData,
            method: 'POST',
            setter: (e) => props.setter(e.list),
            onSuccess: success,
            onError: error,
        }).fetch()
    }

    const success = () => {
        showToast('New Organizational Chart Has Been Created Successfully', 'success')

        setSubmit(false)

        // Reset state
        setData({
            title: '',
            chart: null
        })

        // Reset form inputs (clears file input)
        formRef.current?.reset()

        props.onClose(!props.open)
    }

    const error = () => {
        showToast('There Was An Error While Creating New Organizational Chart', 'error')
        setSubmit(false)
    }

    return (
        <ModalUp
            open={props.open}
            onClose={() => props.onClose(!props.open)}
            title="Add New Organizational Chart"
        >
            <div>
                <form ref={formRef} onSubmit={handleSubmit}>
                    <div className="grid gap-5">
                        <TextField
                            label="Chart Title"
                            name='title'
                            plc='Functional Organizational Chart'
                            onChange={handleChange}
                            val={data.title}
                        />

                        <TextField
                            type="file"
                            label="Chart Image"
                            name='chart'
                            onChange={handleChange}
                        />

                        <LoaderBtn label='Create' variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default AddOrganizationalChartModal