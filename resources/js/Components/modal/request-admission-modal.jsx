import UpModal from "./up-modal"
import { change, sendData } from "../other/function"
import FormTextfield from "../other/form-input"
import FormButton from "../other/button"
import CheckBoxButton from "../other/checkbox"
import { useEffect, useState } from "react"

const RequestAdmissionModal = (props) => {
    const [data, setData] = useState({
        student_id: props.id,
        admission_reason: [],
        other_reason: ''
    })
    useEffect(() => {
        if(props.close) {
            const check = document.querySelectorAll('input[name="admission_reason[]"]:checked')
            check.forEach(e => {
                e.checked = false
            })
            setData((prev) => ({
                ...prev,
                admission_reason: [],
                other_reason: ''
            }))
        }
    }, [props.close])


    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(data)
        props.reload(true, "text-wait", "Your Admission is Generating")
        sendData(
            '/student/admission/create',
            data,
            success,
            error
        )
    }
    const success = (e) => {
        props.reload(true, "success", "Admission Created Successfully")
        removeLoad()
    }
    const removeLoad = () => {
        setTimeout(() => {
            props.reload(false)
        }, 3000)
    }
    const error = () => {
        props.reload(true, "error", "Failed to Generate Admission")
        removeLoad()
    }
    const handleCheck = (e) => {
        const form = e.target.form || e.currentTarget.closest("form") || document;
        const checked = form.querySelectorAll('input[name="admission_reason[]"]:checked');
        const values = Array.from(checked).map((input) => input.value);
    
        setData((prev) => ({
            ...prev,
            admission_reason: values
        }));
    }
    const handleChange = (e) => {
        change(e, setData)
    }
    const minor = [
        {  value: 'Possible Reason 1', label: 'Possible-Reason-1' },
        {  value: 'Possible Reason 2', label: 'Possible-Reason-2' },
        {  value: 'Possible Reason 3', label: 'Possible-Reason-3' },
        {  value: 'Possible Reason 4', label: 'Possible-Reason-4' },
        {  value: 'Possible Reason 5', label: 'Possible-Reason-5' },
        {  value: 'Possible Reason 6', label: 'Possible-Reason-6' },
        {  value: 'Possible Reason 7', label: 'Possible-Reason-7' },
        {  value: 'Possible Reason 8', label: 'Possible-Reason-8' },
        {  value: 'Possible Reason 9', label: 'Possible-Reason-9' },
        {  value: 'Possible Reason 10', label: 'Possible-Reason-10' },
    ]
    return (
        <UpModal
            close={props.close} 
            isEnableOuterClose={props.isEnableOuterClose}
            closeModal={props.closeModal}
            pd={props.pd}
            bgColor='bg-white'
            w='w-[30rem]'>
            <div className="w-full">
                <div className="pt-3 text-[1.2em]">
                    <h1><b>Request Admission Slip</b></h1>
                </div>
                <div className="py-3 w-full">
                    <form onSubmit={handleSubmit} method="post">
                        <div className="grid gap-3">
                            <div>
                                <div className="h-[8rem] overflow-hidden overflow-y-auto">
                                    <CheckBoxButton
                                        label="Reason to Request"
                                        list={minor}
                                        name="admission_reason"
                                        change={handleCheck}
                                    />
                                </div>
                            </div>
                            <div>
                                <FormTextfield
                                    type="textarea"
                                    label='Other Reason'
                                    name='other_reason'
                                    id='other_reason'
                                    error={props.error}
                                    change={handleChange} 
                                    val={data.other_reason}
                                    color={{ border: 'border-blue-700', bg: 'bg-gray-200' }}
                                />
                            </div>
                            <div className="grid justify-end">
                                <FormButton type="submit" label="Submit" />
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </UpModal>
    )
}
export default RequestAdmissionModal