import { readableDate, readableTime } from "../other/function"

const AppointmentScheduleList = (props) => {
    return (
        <div className="w-full h-[22rem]">
            <div className={`${(props.showAction) ? 'pb-3' : 'py-[6px] text-[0.9em]'} px-5 ${(props.showAction) ? '' : 'border-b-[1px] border-gray-300'}`}>
                <b>Upcoming Appointments</b>
            </div>
            <div className="overflow-hidden overflow-y-auto h-[19rem] w-full flex flex-col px-5">
                {(props.list != null) &&
                props.list.map((e, i) =>
                    <Row events={props.events} 
                         data={e} 
                         showAction={props.showAction} 
                    />
                )}
            </div>
        </div>
    )
}
const Row = (props) => {
    return (
        <div className="border-gray-300 border-b-[1px]">
            <div className="flex flex-col gap-4 px-3 py-2">
                <div className="flex justify-between">
                    <div className="text-[1em] text-gray-800">
                        <div className="flex gap-1">
                            <div><i className="fa-solid fa-clock"></i> </div>
                            <div>
                                <span>{readableDate(props.data.date_time_appoint)}</span>
                                <div className="flex text-[0.7em] text-gray-800">
                                    <div>
                                       Starts at {readableTime(props.data.date_time_appoint)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <p 
                        className="cursor-pointer text-[0.8em]"
                        onClick={() => props.events('view', props.data.id)}>
                        <i className="fa-solid fa-circle-info"></i>
                    </p>
                </div>
                <div className="flex flex-col gap-1">
                    {props.showAction &&
                    <div className="text-[0.6em] flex w-full justify-end gap-3">
                        <button 
                            type="button"
                            className="py-1 px-2 bg-gray-600 text-white rounded-md"
                            onClick={() => props.events('cancel', props.data.id, props.data)}>
                                Cancel
                        </button>
                        <button 
                            type="button"
                            className="py-1 px-2 bg-gray-600 text-white rounded-md"
                            onClick={() => props.events('resched', props.data.id, props.data)}>
                                Re-Schedule
                        </button>
                    </div>}
                </div>
            </div>
        </div>
    )
}
export default AppointmentScheduleList
