import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import InputList from "@/Components/input/input-list"
import { useState } from "react"
import LoaderBtn from "@/Components/button/loader-btn"
import { change } from "@/helpers/function"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"
import FileUploadList from "@/Components/input/file-upload-list"

const AddBuildingModal = (props) => {
    const [floor_list, setFloorList] = useState(null),
          [submit, setSubmit] = useState(false)

    const [data, setData] = useState({
        name: ''
    })
    const { showToast } = useToast();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (submit) return;

        const formData = new FormData();
        formData.append("name", data.name);

        floor_list.forEach((floor, index) => {
            formData.append(`floor_list[${index}][name]`, floor.label);
            formData.append(`floor_list[${index}][file]`, floor.file);
        });

        setSubmit(true);

        new APICall({
            link: "/building/add",
            data: formData,
            onSuccess: success,
            onError: error,
        }).send();
    };

    
    const success = (e) => {
        showToast('New Building Has Been Created Successfully', 'success')
        setSubmit(false)
    }
    const error = (e) => {
        showToast('There Was An Error While Creating New Building', 'error')
        setSubmit(false)
    }
    return (
        <ModalUp
            title='Add New Building'
            open={props.open}
            onClose={props.onClose}
            modaClassName="w-[35rem]"
        >
            <div>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-3">
                        <TextField
                            label="Building Name"
                            plc='Building 1'
                            name='name'
                            onChange={(e) => change(e, setData)}
                            val={data.name}
                        />
                        <FileUploadList
                            placeholder='Floor Name'
                            name='floor'
                            addLabelBtn="Add Floor"
                            label='Floor'
                            uploadLabelBtn='Upload Floor Plan'
                            onChange={setFloorList}
                        />
                        <LoaderBtn label='Create' variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default AddBuildingModal