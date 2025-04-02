import { readableDate, readableTime, getData } from "../other/function"
import ProfilePic from "../other/profile-pic"
import { useEffect, useState } from "react"

const AppointmentRequestList = (props) => {

    return (
        <div className="w-full h-[22rem]">
            <div className={`pb-3 px-5`}>
                <b>Appointment Requests</b>
            </div>
            <div className="overflow-hidden overflow-y-auto h-[19rem] w-full flex flex-col px-5">
                {(props.list.length != 0)
                ?
                props.list.map((e, i) => 
                    <Row 
                        data={e} 
                        viewEvent={props.event[0]}
                        confirmEvent={props.event[1]}
                        cancelEvent={props.event[2]}
                    />)
                :
                <div>No Request Yet</div>}
            </div>
        </div>
    )
}
const Row = (props) => {
    const path = window.location.pathname.includes('prefect') ? '../' : '../../'

    return (
        <div className="border-gray-300 border-b-[1px]">
            <div className="flex flex-col gap-2 px-3 py-2">
                <div className="flex justify-between">
                    <div className="text-[0.8em]">
                        <div className="grid gap-2">
                            <div className="flex gap-2">
                                <div className="flex-shrink-0">
                                    <ProfilePic 
                                        size={2.3} 
                                        src={`${path}user-assets/${props.data.user.username}/profile-${props.data.user.username}.jpg`}
                                    />
                                </div>
                                <div>
                                    <h1>{props.data.user.first_name}</h1>
                                    <p>{props.data.user.user_type}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button type="button" className="text-[0.9em]" onClick={()=>props.viewEvent(props.data.id)}>
                        <i className="fa-solid fa-circle-info"></i>
                    </button>
                </div>
                <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center gap-3">
                        <div className="flex-shrink-0">
                            <div className="text-[0.8em]">Date-Time Requested</div>
                            <div className="flex text-[0.7em] gap-2 text-gray-800">
                                <div>
                                    <i className="fa-solid fa-clock"></i> <span>{readableDate(props.data.created_at)}</span>
                                </div>
                                <div>
                                    {readableTime(props.data.created_at)}
                                </div>
                            </div>
                        </div>
                        <div className="text-[0.8em]">
                            <div className="bg-blue-500 px-2 py-1 text-white rounded-md text-[0.8em] text-center">
                                {props.data.request_type}
                            </div>
                        </div>
                    </div>
                    <div className="text-[0.7em] flex w-full gap-3">
                        <button 
                            type="button"
                            className="py-1 px-3 bg-green-600 text-white rounded-md"
                            onClick={() => props.confirmEvent(props.data.request_type, props.data.id)}>
                                Confirm
                        </button>
                        <button 
                            type="button"
                            className="py-1 px-3 bg-red-500 text-white rounded-md"
                            onClick={() => props.cancelEvent(props.data.id)}>
                                Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default AppointmentRequestList