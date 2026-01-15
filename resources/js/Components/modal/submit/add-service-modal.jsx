import TextField from "@/Components/input/textfield"
import ModalUp from "../effect/modal-up"
import LoaderBtn from "@/Components/button/loader-btn"
import TextArea from "@/Components/input/textarea"
import FileUploadList from "@/Components/input/file-upload-list"
import RadioButton from "@/Components/input/radio"

const AddServiceModal = (props) => {
    return (
        <ModalUp
            open={props.open}
            onClose={props.onClose}
            title='Add New Service'
            modaClassName="w-[35rem]"
        >
            <div>
                <form action="">
                    <div className="grid gap-3">
                        <TextField
                            label="Service Name"
                            plc="E.g. Document Processing"
                        />
                        <RadioButton
                            label="Service Type"
                            list={[
                                { value: "internal", label: "Internal" },
                                { value: "external", label: "External" }
                            ]}
                            name="service"
                        />
                        <TextArea
                            label="Description"
                            plc="Brief description about this service"
                            rows={6}
                        />
                        <FileUploadList
                            label="Service Picture"
                            addLabelBtn="Add Picture"
                            placeholder='No picture uploaded yet'
                            uploadLabelBtn="Upload Picture"
                            includeLabelField={false}
                        />
                        <LoaderBtn label='Create' variant="green" />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default AddServiceModal