import UpModal from "./up-modal"
import CheckBoxButton from "../other/checkbox"
import FormTextfield from "../other/form-input"
import FormButton from "../other/button"
import { change, sendData } from "../other/function"
import { useState } from "react"

const RequestGatePassModal = (props) => {
    
    const [data, setData] = useState({
        user_id: props.user_id,
        reason: [],
        other_reason: "",
    });
    const handleChange = e => {
        change(e, setData)
    }
    const handleCheck = (e) => {
        const form = e.target.form || e.currentTarget.closest("form") || document;
        const checked = form.querySelectorAll('input[name="reason[]"]:checked');
        const values = Array.from(checked).map((input) => input.value);
    
        setData((prev) => ({
            ...prev,
            reason: values
        }));
    }
    const handleSubmit = e => {
        e.preventDefault()
        props.reload(true, "text-wait", "Your Gate Pass is Generating")
        sendData(
            `/gatepass/create`, 
            data, 
            success, 
            error
        )
    }
    const success = (e) => {
        props.reload(true, "success", "Gate Pass Created Successfully")
        removeLoad()
    }
    const removeLoad = () => {
        setTimeout(() => {
            props.reload(false)
        }, 3000)
    }
    const error = () => {
        props.reload(true, "error", "Failed to Generate Gate Pass")
        removeLoad()
    }
    const radioOption = [
        { val: 'Lost ID (With Affidavit of Lost)' , label: 'Lost ID (With Affidavit of Lost)'},
        { val: 'Request For New ID' , label: 'Request For New ID'},
    ]
    return (
        <UpModal
            close={props.close} 
            isEnableOuterClose={props.isEnableOuterClose}
            closeModal={props.closeModal}
            pd={props.pd}
            bgColor='bg-white'
            w='w-[28rem]'>
            <div className="w-full">
                <div className="w-full">
                    <form method="post" onSubmit={handleSubmit}>
                        <div className="grid gap-2">
                            <div className="text-[1.2em] pb-3">
                                <h1><b>Request Gate Pass Slip</b></h1>
                            </div>
                            <div className="grid gap-3">
                                <div>
                                    <CheckBoxButton 
                                        name='reason' 
                                        id='reason' 
                                        label='Reason to Request Gate Pass' 
                                        flex={false}
                                        list={radioOption}
                                        change={handleCheck}
                                    />
                                </div>
                                <div>
                                    <FormTextfield
                                        type="textarea"
                                        label='Other Reason'
                                        name='other_reason'
                                        id='other_reason'
                                        val={data.other_reason}
                                        error={props.error}
                                        change={handleChange} 
                                        color={{ border: 'border-blue-700', bg: 'bg-gray-200' }}
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <FormButton label='Send' type="submit" />
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </UpModal>
    )
}
export default RequestGatePassModal