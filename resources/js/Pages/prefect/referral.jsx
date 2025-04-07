import AuthLayout from "@/Layouts/auth-layout"
import { useState } from "react"
import ReferralList from "@/Components/list/referral-list"
import ViewReferralModal from "@/Components/modal/view-referral-modal"

const PrefectReferral = (props) => {
    const [viewReferral, openViewReferral] = useState(false),
          [id, setId] = useState('')

    const setViewReferralId = (i) => {
        openViewReferral(true)
        setId(i)
    }
    return (
        <>
        <ViewReferralModal 
            close={viewReferral} 
            closeModal={openViewReferral} 
            pd={['px-10', 'py-7']}
            isEnableOuterClose={true} 
            setId={setViewReferralId}
            id={id}
        />
        <AuthLayout user={props.user}>
            <div className="w-full py-10">
                <div className="w-full grid gap-10 relative">
                    <div className="flex items-center">
                        <h1 className="text-[1.7em]">
                            <b>Referral</b>
                        </h1>
                    </div>
                    <div className="w-full">
                        <ReferralList 
                            list={props.referral}
                            style={true} 
                        />
                    </div>
                </div>
            </div>
        </AuthLayout>
        </>
    )
}
export default PrefectReferral