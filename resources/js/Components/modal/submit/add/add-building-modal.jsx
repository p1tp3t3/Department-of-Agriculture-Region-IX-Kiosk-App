import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import InputList from "@/Components/input/input-list"
import { useState } from "react"
import LoaderBtn from "@/Components/button/loader-btn"
import { change } from "@/helpers/function"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"

const AddBuildingModal = (props) => {
    const [floor_list, setFloorList] = useState([]),
          [submit, setSubmit] = useState(false),
          [formKey, setFormKey] = useState(0)

    const [data, setData] = useState({
        name: ''
    })

    const { showToast } = useToast();

    const resetForm = () => {
        setData({ name: '' })
        setFloorList([])
        setFormKey(prev => prev + 1)
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (submit) return;

        const rawData = new FormData(e.target)
        const formData = new FormData();

        formData.append("name", data.name)

        floor_list.forEach((floor, index) => {
            formData.append(`floor_list[${index}]`, floor)
        })

        formData.append("picture", rawData.get("picture"))

        setSubmit(true)

        new APICall({
            link: "/building/add",
            data: formData,
            method: 'POST',
            setter: (e) => props.setter(e.list),
            onSuccess: success,
            onError: error,
        }).fetch()
    };

    const success = () => {
        showToast("New Building Has Been Created Successfully", "success")
        setSubmit(false)
        resetForm()
        props.onClose(!props.open)
    }

    const error = () => {
        showToast("There Was An Error While Creating New Building", "error")
        setSubmit(false)
    }

    return (
        <ModalUp
            title="Add New Building"
            open={props.open}
            onClose={() => props.onClose(!props.open)}
            modaClassName="w-[35rem]"
        >
            <div>
                <form onSubmit={handleSubmit} key={formKey}>
                    <div className="grid gap-3">
                        <TextField
                            label="Building Name"
                            plc="Building 1"
                            name="name"
                            onChange={(e) => change(e, setData)}
                            val={data.name}
                        />
                        <TextField
                            type="file"
                            label="Picture"
                            name="picture"
                        />
                        <InputList
                            label="Floors"
                            values={floor_list}
                            placeholder={["Floor Name"]}
                            addBtnLabel="Add Floor"
                            mode="single"
                            name="floor_list"
                            onValuesChange={setFloorList}
                        />
                        <LoaderBtn label="Create" variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default AddBuildingModal