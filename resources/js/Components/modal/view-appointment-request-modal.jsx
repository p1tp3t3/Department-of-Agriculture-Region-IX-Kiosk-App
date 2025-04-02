import UpModal from "./up-modal"
import ProfilePic from "../other/profile-pic"
import { getData, readableDate, readableTime } from "../other/function"
import { useState, useEffect } from "react"


const ViewAppointmentRequestModal = (props) => {
    const [data, setData] = useState(null)

    useEffect(() => {
        if(props.close) {
            getAppointmentReqInfo()
        }else {
            setData(null)
        }
    }, [props.close])
    const getAppointmentReqInfo = () => {
        getData(
            'post',
            `/prefect/appointment/req/get/${props.id}`,
            {},
            setData,
            ()=>{},
            ()=>{}
        )
    }
    const path = window.location.pathname.includes('prefect') ? '../' : '../../'

    const getStatus = (s) => {
        switch(s) {
            case 'schedule':
                return 'Schedule for Appointment'
            case 'reschedule':
                return 'Reschedule an Appointment'
            case 'cancel':
                return 'Cancel an Appointment'
        }
    }

    return (
        <UpModal
            close={props.close} 
            closeModal={props.closeModal}
            isEnableOuterClose={props.isEnableOuterClose}
            pd={props.pd}
            bgColor='bg-white'
            w='w-[35rem]'>
            <div className="w-full">
                <div className="grid gap-3">
                    {(data != null)
                    ?
                    <>
                    <div className="text-[1.2em] text-center">
                        <h1><b>{data.user.first_name}'s Appointment Request</b></h1>
                    </div>
                    <div className="grid gap-5">
                        <ProfileSection
                            title='Requester'
                            name={`${data.user.first_name} ${data.user.last_name}`}
                            src={`${path}user-assets/${data.user.username}/profile-${data.user.username}.jpg`}
                            type={data.user.user_type} />
                        <div>
                            <div className="text-[1em]"><b>Date and Time Requested</b></div>
                            <div className="text-[0.8em] flex gap-2">
                                <div>{readableDate(data.created_at)}</div>
                                <div>{readableTime(data.created_at)}</div>
                            </div>
                        </div>
                        <div>
                            <div className="text-[1em]"><b>{getStatus(data.request_type)}</b></div>
                        </div>
                        <div>
                            <div className="text-[1em]"><b>Date and Time to Appoint</b></div>
                            <div className="text-[0.8em] flex gap-2">
                                <div>{readableDate(data.date_time_appoint)}</div>
                                <div>{readableTime(data.date_time_appoint)}</div>
                            </div>
                        </div>
                        <div>
                            <div className="text-[1em]"><b>Reason</b></div>
                            <div className="text-[0.9em]">
                                {data.description}
                            </div>
                        </div>
                    </div>
                    </>
                    :
                    ''}
                </div>
            </div>
        </UpModal>
    )
}
const ProfileSection = ({ title, src, name, type }) => {
    return (
        <div>
            <div className="text-[1em]"><b>{title}</b></div>
            <div className="flex gap-2">
                <div><ProfilePic src={src} size={2.5}/></div>
                <div className="grid content-between">
                    <div className="text-[0.9em]"><h1>{name}</h1></div>
                    <div className="text-[0.8em]"><p>{type}</p></div>
                </div>
            </div>
        </div>
    )
}
export default ViewAppointmentRequestModal