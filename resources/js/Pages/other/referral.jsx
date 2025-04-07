import AuthLayout from "@/Layouts/auth-layout"
import ReferralList from "@/Components/list/referral-list"
import Reload from "@/Components/other/reload"
import IssueReferralModal from "@/Components/modal/issue-referral-modal"
import { useState } from "react"

const Referral = (props) => {
    const [issueReferral, openIssueReferral] = useState(false),
          [reload, setReload] = useState(false),
          [reloadType, setReloadType] = useState(""),
          [reloadLabel, setReloadLabel] = useState(""),

          [data, setData] = useState({
              referrer_id: props.user.user_id,
              referred_student_id: '',
              referral_reason: ''
          })
    const isReload = () => {
        return reload ? "opacity-1 z-50" : "opacity-0 z-[-1]";
    }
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
        <IssueReferralModal 
            close={issueReferral} 
            closeModal={openIssueReferral} 
            pd={['px-10', 'py-7']}
            isEnableOuterClose={true} 
            setter={setData}
            val={data}
            reload={loadRegister}
            student_list={props.students}
        />
        <AuthLayout user={props.user}>
            <div className="w-full py-10">
                <div className="w-full grid gap-10 relative">
                    <div className="flex w-full justify-between items-center">
                        <h1 className="text-[1.7em]"><b>My Referrals</b></h1>
                        <div>
                            <button 
                                type="button"
                                className="px-4 py-2 bg-blue-700 text-[0.9em] text-white rounded"
                                onClick={() => openIssueReferral(true)}
                            >
                                Issue Referral
                            </button>
                        </div>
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
export default Referral