import ImageCrop from "@/Components/input/image-crop"
import ModalUp from "../../effect/modal-up"
import LoaderBtn from "@/Components/button/loader-btn"
import { useState } from "react"
import defEmp from '@/images/default-emp.jpg'
import TextField from "@/Components/input/textfield"
import DropDownField from "@/Components/input/dropdown"
import { APICall } from "@/helpers/api-caller"
import { change } from "@/helpers/function"
import { useToast } from "@/context-provider/output-toast-context"

const AddEmployeeModal = (props) => {
    const [file, setFile] = useState(null),
          [rawFile, setRawFile] = useState(null),
          [submit, setSubmit] = useState(false),
          [formKey, setFormKey] = useState(0)

    const { showToast } = useToast()

    const initialData = {
        profile_picture: null,
        id_number: null,
        first_name: null,
        middle_name: null,
        last_name: null,
        position: '',
        department: '',
    }

    const [data, setData] = useState(initialData)

    const handleChange = (e) => {
        change(e, setData)
    }

    const resetForm = () => {
        setData(initialData)
        setFile(null)
        setRawFile(null)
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

        formData.append('profile_picture', rawFile)

        setSubmit(true)

        new APICall({
            link: '/employee/add',
            method: 'POST',
            data: formData,
            setter: (e) => props.setter(e.list),
            onSuccess: success,
            onError: error,
        }).fetch()
    }

    const success = () => {
        showToast('New Employee Has Beed Created Successfully', 'success')
        setSubmit(false)
        resetForm()
        props.onClose?.(!props.open)
    }

    const error = () => {
        showToast('There Was An Errr While Creating New Employee', 'error')
        setSubmit(false)
    }

    return (
        <ModalUp
            open={props.open}
            title="Add New Employee"
            onClose={() => props.onClose(!props.open)}
            modaClassName="w-[40rem]"
        >
            <form onSubmit={handleSubmit} key={formKey}>
                <div>
                    <div className="grid gap-5">
                        <div>
                            <ImageCrop
                                image={file || defEmp}
                                onSave={setFile}
                                size={10}
                                rounded
                                setFile={setRawFile}
                            />
                        </div>

                        <div className="grid gap-5">
                            <TextField
                                label='ID No.'
                                plc='R-1223'
                                variant="yellow"
                                onChange={handleChange}
                                val={data.id_number}
                                name='id_number'
                            />

                            <div className="flex gap-5 w-full">
                                <div className="w-full">
                                    <TextField
                                        label='First Name'
                                        plc='Pablo'
                                        onChange={handleChange}
                                        name="first_name"
                                        val={data.first_name}
                                    />
                                </div>

                                <div className="w-full">
                                    <TextField
                                        label='Middle Initial / Name'
                                        plc='D. / Desiderio'
                                        onChange={handleChange}
                                        name="middle_name"
                                        val={data.middle_name}
                                        required={false}
                                    />
                                </div>

                                <div className="w-full">
                                    <TextField
                                        label='Last Name'
                                        plc='Escobar'
                                        onChange={handleChange}
                                        name="last_name"
                                        val={data.last_name}
                                    />
                                </div>
                            </div>

                            <div>
                                <DropDownField
                                    def='Select Position'
                                    list={props.positions}
                                    name="position"
                                    onChange={handleChange}
                                    val={data.position}
                                />
                            </div>

                            <div>
                                <DropDownField
                                    def='Select Office'
                                    onChange={handleChange}
                                    name="department"
                                    val={data.department}
                                    list={props.departments}
                                />
                            </div>
                        </div>

                        <LoaderBtn label='Create' variant="green" load={submit} />
                    </div>
                </div>
            </form>
        </ModalUp>
    )
}

export default AddEmployeeModal