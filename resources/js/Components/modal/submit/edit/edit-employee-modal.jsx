import ImageCrop from "@/Components/input/image-crop"
import ModalUp from "../../effect/modal-up"
import LoaderBtn from "@/Components/button/loader-btn"
import { useEffect, useState } from "react"
import TextField from "@/Components/input/textfield"
import DropDownField from "@/Components/input/dropdown"
import { APICall } from "@/helpers/api-caller"
import { change } from "@/helpers/function"
import { useToast } from "@/context-provider/output-toast-context"

const EditEmployeeModal = (props) => {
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

    useEffect(() => {
        if (props.open && props.data != null) {
            setData({
                profile_picture: `/images/profile-pic/${props.data.profile_picture}`,
                id: props.data.id,
                id_number: props.data.id_number,
                first_name: props.data.first_name,
                middle_name: props.data.middle_name,
                last_name: props.data.last_name,
                position: props.data.position_id,
                department: props.data.department_id,
            })
            setFile(null)
            setRawFile(null)
            setFormKey((prev) => prev + 1)
        }
    }, [props.open, props.data])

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

        formData.append("id", props.data.id)

        if (rawFile) formData.append("profile_picture", rawFile)
        else formData.delete("profile_picture")

        setSubmit(true)

        new APICall({
            link: "/employee/update",
            data: formData,
            method: "POST",
            setter: (e) => props.setter(e.list),
            onSuccess: success,
            onError: error,
        }).fetch()
    }

    const success = () => {
        showToast(`Employee ${props.data.id_number}'s Profile Has Been Updated Successfully`, "success")
        setSubmit(false)
        resetForm()
        props.onClose(!props.open)
    }

    const error = () => {
        showToast("There Was An Error While Updating Selected Employee", "error")
        setSubmit(false)
    }

    return (
        <ModalUp
            open={props.open}
            title={`Edit Employee ${props.data != null ? props.data.id_number : ""}'s Profile`}
            onClose={() => props.onClose(!props.open)}
            modaClassName="w-[40rem]"
        >
            <form onSubmit={handleSubmit} key={formKey}>
                <div>
                    <div className="grid gap-5">
                        <div>
                            <ImageCrop
                                image={file || data.profile_picture}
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
                                        label="First Name"
                                        plc="Pablo"
                                        onChange={handleChange}
                                        name="first_name"
                                        val={data.first_name}
                                    />
                                </div>

                                <div className="w-full">
                                    <TextField
                                        label="Middle Initial / Name"
                                        plc="D. / Desiderio"
                                        onChange={handleChange}
                                        name="middle_name"
                                        val={data.middle_name}
                                        required={false}
                                    />
                                </div>

                                <div className="w-full">
                                    <TextField
                                        label="Last Name"
                                        plc="Escobar"
                                        onChange={handleChange}
                                        name="last_name"
                                        val={data.last_name}
                                    />
                                </div>
                            </div>

                            <div>
                                <DropDownField
                                    def="Select Position"
                                    list={props.positions}
                                    name="position"
                                    onChange={handleChange}
                                    val={data.position}
                                />
                            </div>

                            <div>
                                <DropDownField
                                    def="Select Office"
                                    onChange={handleChange}
                                    name="department"
                                    val={data.department}
                                    list={props.departments}
                                />
                            </div>
                        </div>

                        <LoaderBtn label="Save Changes" variant="green" load={submit} />
                    </div>
                </div>
            </form>
        </ModalUp>
    )
}

export default EditEmployeeModal