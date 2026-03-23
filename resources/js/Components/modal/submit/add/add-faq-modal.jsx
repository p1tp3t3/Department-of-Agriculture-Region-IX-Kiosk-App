import TextField from "@/Components/input/textfield";
import ModalUp from "../../effect/modal-up";
import TextArea from "@/Components/input/textarea";
import LoaderBtn from "@/Components/button/loader-btn";
import InputList from "@/Components/input/input-list";
import { useState } from "react";
import { APICall } from "@/helpers/api-caller";
import { useToast } from "@/context-provider/output-toast-context";
import DropDownField from "@/Components/input/dropdown";

const AddFAQModal = (props) => {
    const [urls, setUrls] = useState([]);
    const [files, setFiles] = useState([]);
    const [submit, setSubmit] = useState(false);
    const [formKey, setFormKey] = useState(0);

    const { showToast } = useToast();

    const resetForm = () => {
        setUrls([]);
        setFiles([]);
        setFormKey((prev) => prev + 1);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (submit) return;

        const form = new FormData(e.target);
        const d = new FormData();

        d.append("category", form.get("category"));
        d.append("question", form.get("question"));
        d.append("answer", form.get("answer"));

        if (Array.isArray(urls)) {
            urls.forEach((item, index) => {
                if (item?.first && item?.second) {
                    d.append(`urls[${index}][label]`, item.first);
                    d.append(`urls[${index}][link]`, item.second);
                }
            });
        }

        setSubmit(true);

        new APICall({
            link: "/faqs/add",
            method: "POST",
            data: d,
            setter: (e) => props.setter(e.list),
            onSuccess: () => {
                showToast("New FAQ Has Been Created Successfully", "success");
                setSubmit(false);
                resetForm();
                props.onClose(!props.open);
            },
            onError: (err) => {
                showToast(err.response?.data.message, "error");
                setSubmit(false);
            },
        }).fetch();
    };

    return (
        <ModalUp
            title="Add New FAQ"
            open={props.open}
            onClose={() => props.onClose(!props.open)}
            modaClassName="w-[40rem]"
        >
            <form onSubmit={handleSubmit} key={formKey}>
                <div className="grid gap-5">
                    <DropDownField
                        def="Select Category"
                        list={[
                            { value: "general", label: "General" },
                            { value: "building", label: "Building" },
                            { value: "facilities", label: "Facilities" },
                            { value: "service", label: "Services" },
                            { value: "events", label: "Events" },
                        ]}
                        name="category"
                    />

                    <TextField
                        label="Question"
                        name="question"
                        plc="How Was Your Day?"
                    />

                    <TextArea
                        label="Answer"
                        name="answer"
                        plc="It Was A Good Day"
                        rows={10}
                    />

                    <div className="grid gap-3">
                        <p className="text-sm text-gray-800">U.R.L (Optional)</p>
                        <InputList
                            placeholder={["Facebook", "https://www.fcebook.com"]}
                            mode="double"
                            name="url"
                            addBtnLabel="Add U.R.L"
                            values={urls}
                            onValuesChange={setUrls}
                            required={false}
                            fieldType={['text', 'text']}
                        />
                    </div>

                    {/*
                    <FileUploadList
                        onChange={setFiles}
                        required={false}
                    />
                    */}

                    <LoaderBtn label="Submit" variant="green" load={submit} />
                </div>
            </form>
        </ModalUp>
    );
};

export default AddFAQModal;