import ModalUp from "../../effect/modal-up";
import TextArea from "@/Components/input/textarea";
import LoaderBtn from "@/Components/button/loader-btn";
import InputList from "@/Components/input/input-list";
import { useEffect, useState } from "react";
import { APICall } from "@/helpers/api-caller";
import { useToast } from "@/context-provider/output-toast-context";
import DropDownField from "@/Components/input/dropdown";
import { change } from "@/helpers/function";
import TextField from "@/Components/input/textfield";

const EditFAQModal = (props) => {
    const [urls, setUrls] = useState([]);
    const [submit, setSubmit] = useState(false);
    const [formKey, setFormKey] = useState(0);

    const initialData = {
        question: '',
        category: '',
        answer: '',
    };

    const [data, setData] = useState(initialData);

    const { showToast } = useToast();

    useEffect(() => {
        if (props.open && props.data) {
            const faq = props.data;

            setData({
                question: faq.question || '',
                category: faq.category || '',
                answer: faq.answer || '',
            });

            const result = Array.isArray(faq.url)
                ? faq.url.map((e) => ({
                    first: e.name,
                    second: e.url,
                }))
                : [];

            setUrls(result);
            setFormKey((prev) => prev + 1);
        }
    }, [props.open, props.data]);

    const resetForm = () => {
        setData(initialData);
        setUrls([]);
        setFormKey((prev) => prev + 1);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (submit) return;

        const d = new FormData();

        d.append("question", data.question);
        d.append("category", data.category);
        d.append("answer", data.answer);
        d.append("id", props.data.id);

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
            link: "/faqs/update",
            method: "POST",
            data: d,
            setter: (e) => props.setter(e.list),
            onSuccess: () => {
                showToast("Selected FAQ Has Been Updated Successfully", "success");
                setSubmit(false);
                resetForm();
                props.onClose(!props.open);
            },
            onError: () => {
                showToast("There Was An Error While Updating Selected FAQ", "error");
                setSubmit(false);
            },
        }).fetch();
    };

    return (
        <ModalUp
            title={`Edit Question '${props.data?.question}'`}
            open={props.open}
            onClose={() => props.onClose(!props.open)}
            modaClassName="w-[40rem]"
        >
            <form onSubmit={handleSubmit} key={formKey}>
                <div className="grid gap-5">
                    <TextField
                        label="Question"
                        name='question'
                        plc='How Was Your Day?'
                        val={data.question}
                        rows={10}
                        onChange={(e) => change(e, setData)}
                    />
                    <DropDownField
                        def="Select Category"
                        list={[
                            { value: 'general', label: 'General' },
                            { value: 'facilities', label: 'Office' },
                            { value: 'services', label: 'Services' },
                            { value: 'events', label: 'Events' }
                        ]}
                        val={data.category}
                        name='category'
                        onChange={(e) => change(e, setData)}
                    />

                    <TextArea
                        label="Answer"
                        name='answer'
                        plc='It Was A Good Day'
                        val={data.answer}
                        rows={10}
                        onChange={(e) => change(e, setData)}
                    />

                    <div className="grid gap-3">
                        <p className="text-sm text-gray-800">U.R.L (Optional)</p>
                        <InputList
                            placeholder={["Facebook", "https://www.facebook.com"]}
                            mode="double"
                            name='url'
                            addBtnLabel="Add U.R.L"
                            values={urls}
                            onValuesChange={setUrls}
                            required={false}
                            fieldType={['text', 'text']}
                        />
                    </div>

                    <LoaderBtn label='Save Changes' variant="green" load={submit} />
                </div>
            </form>
        </ModalUp>
    );
};

export default EditFAQModal