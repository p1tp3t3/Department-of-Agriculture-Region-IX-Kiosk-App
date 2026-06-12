import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import LoaderBtn from "@/Components/button/loader-btn"
import TextArea from "@/Components/input/textarea"
import DropdownField from '@/Components/input/dropdown'
import { useState } from "react"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"
import InputList from "@/Components/input/input-list"

const AddServiceModal = (props) => {
    const [submit, setSubmit] = useState(false)
    const [formKey, setFormKey] = useState(0)

    const initialData = {
        name: '',
        department: '',
        description: '',
        file: null,
    }

    const [data, setData] = useState(initialData)
    const [urls, setUrls] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const { showToast } = useToast()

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

        setSubmit(true)

        new APICall({
            link: '/service/add',
            data: formData,
            method: 'POST',
            setter: (e) => props.setter(e.list),
            onSuccess: success,
            onError: error,
        }).fetch()
    }

    const success = () => {
        showToast('New Service Has Been Created Successfully', 'success')
        setSubmit(false)
        resetForm()
        props.onClose(!props.open)
    }

    const error = () => {
        showToast('There Was An Error While Creating New Service', 'error')
        setSubmit(false)
    }

    return (
        <ModalUp
            open={props.open}
            onClose={() => props.onClose(!props.open)}
            title='Add New Service'
            modaClassName="w-[35rem]"
        >
            <div>
                <form onSubmit={handleSubmit} key={formKey}>
                    <div className="grid gap-5">
                        <div className="grid gap-3">
                            <TextField
                                label="Service Name"
                                plc="E.g. Document Processing"
                                onChange={handleChange}
                                val={data.name}
                                name='name'
                            />
                            {/*
                            <InputList
                                label="Service Transaction Type"
                                placeholder={["Transaction Type"]}
                                name="transaction_type"
                                addBtnLabel="Add Transactions"
                                values={transactions}
                                onValuesChange={setTransactions}
                                fieldType={'dropdown'}
                                max={3}
                                dropdownOptions={[
                                    { val: 'g-c', label: 'Government to Citizen' },
                                    { val: 'g-b', label: 'Government to Business' },
                                    { val: 'g-g', label: 'Government to Government' },
                                ]}
                            /> */}
                            <DropdownField
                                def='Select Division'
                                name="department"
                                onChange={handleChange}
                                val={data.department}
                                list={props.departments}
                            />
                            <TextArea
                                label="Description"
                                plc="Brief description about this service"
                                rows={6}
                                onChange={handleChange}
                                val={data.description}
                                name='description'
                            />
                            {/*
                            <InputList
                                label="Service Requirements"
                                placeholder={["Requirement Label"]}
                                name="requirement"
                                addBtnLabel="Add Requirements"
                                values={urls}
                                onValuesChange={setUrls}
                                fieldType={'text'}
                            /> */}
                            <TextField
                                label="Citizen's Charter PDF File / Image File"
                                type="file"
                                onChange={handleChange}
                                name='file'
                            />
                            {/*
                            <InputList
                                placeholder={["Client Step", "Agency", "Fees", "Processing", "Person Involved"]}
                                mode="five"
                                name="client_step"
                                addBtnLabel="Add Client Step"
                                values={urls}
                                onValuesChange={setUrls}
                                required={false}
                                fieldType={['text', 'textarea', 'textarea', 'textarea', 'textarea']}
                            /> */}
                        </div>
                        <LoaderBtn label='Create' variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default AddServiceModal