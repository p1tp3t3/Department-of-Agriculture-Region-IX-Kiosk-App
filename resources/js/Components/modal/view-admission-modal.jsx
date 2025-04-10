import UpModal from "./up-modal"
import ProfilePic from "../other/profile-pic"
import { useState, useEffect } from "react"
import { getData } from "../other/function"

const ViewAdmissionModal = (props) => {

    const [data, setData] = useState(null)

    useEffect(() => {
        if(props.close) {
            getAdmissionInfo()
        }else {
            setData(null)
        }
    }, [props.close])
    const getAdmissionInfo = () => {
        getData(
            'post',
            `/admission/get/${props.id}`,
            {},
            setData,
            ()=>{},
            ()=>{}
        )
    }

    const path = window.location.pathname.includes('prefect') ? '../' : '../../'

    return (
        <UpModal
            close={props.close} 
            closeModal={props.closeModal}
            isEnableOuterClose={props.isEnableOuterClose}
            pd={props.pd}
            bgColor='bg-white'
            w='w-[27rem]'>
            <div className="w-full">
                <div className="grid gap-3">
                    {(data != null) &&
                    <>
                    <div className="text-[1.4em] text-center">
                        <h1><b>{data.user.first_name}'s Admission</b></h1>
                    </div>
                    <div className="grid gap-5">
                        <div className="grid gap-2">
                            <ProfileSection
                                title='Student'
                                name={`${data.user.first_name} ${data.user.last_name}`}
                                src={`${path}user-assets/${data.user.username}/profile-${data.user.username}.jpg`}
                                program={`${data.user.student.program.name} ${data.user.student.year_level}`} />
                        </div>
                        <div className="grid gap-2">
                            <div><b>Reason for Admission</b></div>
                            <div className="grid gap-1">
                                {data.admission_reason.map((e, i) =>    
                                    <div className="text-[0.9em]">
                                        {e.reason}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    </>}
                </div>
            </div>
        </UpModal>
    )
}
const ProfileSection = ({ title, src, name, program }) => {
    return (
        <div>
            <div className="text-[1em]"><b>{title}</b></div>
            <div className="flex gap-2">
                <div><ProfilePic src={src} size={2.5}/></div>
                <div className="grid content-between">
                    <div className="text-[0.9em]"><h1>{name}</h1></div>
                    <div className="text-[0.8em]"><p>{program}</p></div>
                </div>
            </div>
        </div>
    )
}
export default ViewAdmissionModal