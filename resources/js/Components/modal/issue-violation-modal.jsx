import UpModal from "./up-modal"
import FormTextfield from "../other/form-input"
import DropdownField from "../other/dropdown"
import FormButton from "../other/button"
import { sendData, change } from "../other/function"
import CheckBoxButton from "../other/checkbox"


const IssueViolationModal = (props) => {

    const handleSubmit = (e) => {
        e.preventDefault()
    }
    const handleChange = (e) => {
    }
    const minor = [
        { label: 'V1', value: 'v1'},
        { label: 'V2', value: 'v2'},
        { label: 'V3', value: 'v3'},
        { label: 'V4', value: 'v4'},
        { label: 'V5', value: 'v5'},
        { label: 'V6', value: 'v6'},
        { label: 'V7', value: 'v7'},
        { label: 'V8', value: 'v8'},
        { label: 'V9', value: 'v9'},
        { label: 'V10', value: 'v10'},
        { label: 'V11', value: 'v11'},
    ]
    const renderOffense = (s) => {
        const l = []
        let a = 0
        while(a < s) {
            l.push(<div>Violation1</div>)
            a++
        }
        return l.map((e, i) => <span 
                                   key={i} 
                                   className="py-2 px-3 bg-red-300 rounded-md text-[0.8em] flex-grow-0 flex-shrink-0"
                                >
                                   {e}
                               </span>
        )
    }
    return (
        <UpModal 
            close={props.close} 
            closeModal={props.closeModal}
            isEnableOuterClose={props.isEnableOuterClose}
            pd={props.pd}
            bgColor='bg-white'
            w='w-[40rem]'> 
            <div className="w-full">
                <div className="pt-3 text-[1.2em]">
                    <h1><b>Issue Complaint Violation of Case No. 12412</b></h1>
                </div>
                <div className="py-3 w-full">
                    <form onSubmit={handleSubmit} method="post">
                        <div className="grid gap-3">
                            {/**
                             * <div>
                                <div>
                                    <h1>Possible Offenses Commited by Boybolots</h1>
                                </div>
                                <div className="overflow-hidden overflow-y-auto h-[6rem]">
                                    <div className="flex flex-wrap gap-1">
                                        {renderOffense(8)}
                                    </div>
                                </div>
                            </div>
                            */}
                            <div>
                                <div>
                                    <h1>Select Offenses</h1>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <div className="w-full overflow-hidden overflow-y-auto h-[12rem]">
                                        <CheckBoxButton 
                                            label='Minor Offenses'
                                            list={minor}
                                            name='minor_offense'
                                            id={2}
                                        />
                                    </div>
                                    <div className="w-full overflow-hidden overflow-y-auto h-[12rem]">
                                        <CheckBoxButton 
                                            label='Major Offenses'
                                            list={minor}
                                            name='major_offense'
                                            id={3}
                                        />
                                    </div>
                                </div>
                            </div>
                            {/**
                             * <div>
                                <div className="overflow-hidden overflow-y-auto h-[8rem]">
                                    <div className="flex flex-wrap gap-1">
                                        {renderOffense(22)}
                                    </div>
                                </div>
                            </div>
                             */}
                            <div>
                                <FormTextfield
                                    type="textarea"
                                    label='Summary about the Violation'
                                    name='summary'
                                    id='summary'
                                    error={props.error}
                                    change={handleChange} 
                                    color={{ border: 'border-blue-700', bg: 'bg-gray-200' }}
                                />
                            </div>
                            <div className="grid justify-end">
                                <FormButton type="button" label='Submit' />
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </UpModal>
    )
}
export default IssueViolationModal