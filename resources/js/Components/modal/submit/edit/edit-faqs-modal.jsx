import ModalUp from "../../effect/modal-up";
import TextArea from "@/Components/input/textarea";
import LoaderBtn from "@/Components/button/loader-btn";
import InputList from "@/Components/input/input-list";
import { useEffect, useState } from "react";
import { APICall } from "@/helpers/api-caller";
import { useToast } from "@/context-provider/output-toast-context";
import DropDownField from "@/Components/input/dropdown";
import { change } from "@/helpers/function";

const EditFAQModal = (props) => {
    const [urls, setUrls] = useState([]);
    const [submit, setSubmit] = useState(false)
    const [data, setData] = useState({
        category: '',
        answer: '',
    })

    const { showToast } = useToast()

    useEffect(() => {
        if(props.open) {
            const faq = props.data
            setData((prev) => ({
                ...prev,
                category: faq.category,
                answer: faq.answer,
            }))
            const result = faq.url.map((e, i) => ({
                first: e.name,
                second: e.url
            }));
            setUrls(result)
        }
    }, [props.open])


    const handleSubmit = (e) => {
        e.preventDefault();

        const form = new FormData(e.target);
        const d = new FormData();

        /* Required fields */
        d.append("category", data.category);
        d.append("answer", data.answer);
        d.append('id', props.data.id)

        /* URLs (double input: label + link) */
        if (Array.isArray(urls)) {
            urls.forEach((item, index) => {
            if (item?.first && item?.second) {
                d.append(`urls[${index}][label]`, item.first);
                d.append(`urls[${index}][link]`, item.second);
            }
            });
        }

        d.forEach((e, k) => console.log(k, ': ', e))
        if(!submit) {
            setSubmit(true)
            new APICall({
                link: "/faqs/update",
                method: 'POST',
                data: d,
                setter: (e) => props.setter(e.list),
                onSuccess: () => {
                    showToast('Selected FAQ Has Been Updated Successfully', 'success')
                    setSubmit(false)
                },
                onError: (e) => {
                    showToast('There Was An Error While Updating Selected FAQ' , 'error')
                    setSubmit(false)
                },
            }).fetch();
        }
    };

    return (
        <ModalUp
            title={`Edit Question '${props.data?.question}'`}
            open={props.open}
            onClose={props.onClose}
            modaClassName="w-[40rem]"
        >
            <form onSubmit={handleSubmit}>
                <div className="grid gap-5">
                    <DropDownField
                        def="Select Category"
                        list={[
                            { value: 'general', label: 'General' },
                            { value: 'building', label: 'Building' },
                            { value: 'facilities', label: 'Facilities' },
                            { value: 'service', label: 'Services' },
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
                        <p className="text-sm text-gray-800">U.R.L (Optional)</p><InputList
                            placeholder={["Facebook", "https://www.facebook.com"]}
                            mode="double"
                            name='url'
                            addBtnLabel="Add U.R.L"
                            values={urls}
                            onValuesChange={setUrls}
                            required={false}
                        />
                    </div>
                    <LoaderBtn label='Save Changes' variant="green" load={submit} />
                </div>
            </form>
        </ModalUp>
    )
}

export default EditFAQModal