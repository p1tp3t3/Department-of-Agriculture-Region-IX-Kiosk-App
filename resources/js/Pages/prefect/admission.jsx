import AuthLayout from "@/Layouts/auth-layout"
import { useState, useEffect } from "react"
import RequestAdmissionModal from "@/Components/modal/request-admission-modal"
import AdmissionList from "@/Components/list/admission-list"
import AdmissionRequestList from "@/Components/list/admission-request-list"


const PrefectAdmission = (props) => {
    const [data, setData] = useState({
        reason: "",
        other_reason: "",
    });

    return (
        <>
        <AuthLayout user={props.user}>
            <div className="w-full py-10">
                <div className="w-full grid gap-10 relative">
                    <div className="flex justify-between items-center">
                        <h1 className="text-[1.7em]">
                            <b>Student Admission</b>
                        </h1>
                    </div>
                    <div className="w-full">
                        <AdmissionRequestList style={true} />
                    </div>
                </div>
            </div>
        </AuthLayout>
        </>
    )
}
export default PrefectAdmission