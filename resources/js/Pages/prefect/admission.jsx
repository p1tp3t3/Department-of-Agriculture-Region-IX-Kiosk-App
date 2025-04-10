import AuthLayout from "@/Layouts/auth-layout"
import { useState, useEffect } from "react"
import RequestAdmissionModal from "@/Components/modal/request-admission-modal"
import AdmissionList from "@/Components/list/admission-list"
import AdmissionRequestList from "@/Components/list/admission-request-list"
import { sendData, getData } from "@/Components/other/function"
import Reload from "@/Components/other/reload"
import ViewAdmissionModal from "@/Components/modal/view-admission-modal"


const PrefectAdmission = (props) => {
    
    const [id, setId] = useState(''),
          [viewAdmission, openViewAdmission] = useState(false),
          [reload, setReload] = useState(false),
          [reloadType, setReloadType] = useState(""),
          [reloadLabel, setReloadLabel] = useState("")

    const setEvents = (i, type) => {
        switch(type) {
            case 'confirm':
                loadRegister(true, 'success', 'Admission Approved Successfully')
                removeLoad()
                break
            case 'cancel':
                loadRegister(true, 'success', 'Admission Disapproved Successfully')
                removeLoad()
                break
            case 'view':
                setId(i)
                openViewAdmission(true)
                break
        }
    }
    const removeLoad = () => {
        setTimeout(() => {
            loadRegister(false)
        }, 3000)
    }
    const loadRegister = (r, t, l) => {
        setReload(r);
        setReloadType(t);
        setReloadLabel(l);
    };
    const isReload = () => {
        return reload ? "opacity-1 z-50" : "opacity-0 z-[-1]";
    };
    return (
        <>
        <Reload
            transition={isReload()}
            type={reloadType}
            label={reloadLabel}
        />
        <ViewAdmissionModal 
            close={viewAdmission} 
            closeModal={openViewAdmission} 
            pd={['px-5', 'py-3']}
            isEnableOuterClose={true} 
            id={id}
        />
        <AuthLayout user={props.user}>
            <div className="w-full py-10">
                <div className="w-full grid gap-10 relative">
                    <div className="flex justify-between items-center">
                        <h1 className="text-[1.7em]">
                            <b>Student Admission</b>
                        </h1>
                    </div>
                    <div className="w-full">
                        <AdmissionRequestList 
                            style={true} 
                            list={props.admission_request_list}
                            events={setEvents}
                        />
                    </div>
                </div>
            </div>
        </AuthLayout>
        </>
    )
}
export default PrefectAdmission