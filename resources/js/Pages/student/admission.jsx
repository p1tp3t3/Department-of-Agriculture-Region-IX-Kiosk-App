import AuthLayout from "@/Layouts/auth-layout"
import AdmissionList from "@/Components/list/admission-list"
import RequestAdmissionModal from "@/Components/modal/request-admission-modal"
import { useState } from "react"
import Reload from "@/Components/other/reload"


const Admission = (props) => {
    const [requestAdmission, openRequestAdmission] = useState(false),
          [reload, setReload] = useState(false),
          [reloadType, setReloadType] = useState(""),
          [reloadLabel, setReloadLabel] = useState("")

    const isReload = () => {
        return reload ? "opacity-1 z-50" : "opacity-0 z-[-1]";
    };
    const loadRegister = (r, t, l) => {
        setReload(r);
        setReloadType(t);
        setReloadLabel(l);
    };
    return (
        <>
        <Reload
            transition={isReload()}
            type={reloadType}
            label={reloadLabel}
        />
        <RequestAdmissionModal 
            close={requestAdmission} 
            closeModal={openRequestAdmission} 
            pd={['px-10', 'py-7']}
            isEnableOuterClose={true} 
            reload={loadRegister}
            id={props.user.user_id}
        />
        <AuthLayout user={props.user}>
            <div className="w-full py-10">
                <div className="w-full grid gap-10 relative">
                    <div className="flex justify-between items-center">
                        <h1 className="text-[1.7em]">
                            <b>My Admission</b>
                        </h1>
                        <div>
                            <button 
                                type="button"
                                className="px-4 py-2 bg-blue-700 text-[0.9em] text-white rounded"
                                onClick={() => openRequestAdmission(true)}>
                                Request Admission
                            </button>
                        </div>
                    </div>
                    <div>
                        <AdmissionList style={true} />
                    </div>
                </div>
            </div>
        </AuthLayout>
        </>
    )
}
export default Admission