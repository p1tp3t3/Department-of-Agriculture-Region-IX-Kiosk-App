import AuthLayout from "@/Layouts/auth-layout"
import RequestGatePassModal from "@/Components/modal/request-gatepass-modal"
import { useState } from "react"
import GatePassRequestList from "@/Components/list/gatepass-request-list"
import DropdownField from "@/Components/other/dropdown"
import GatePassList from "@/Components/list/gate-pass-list"
import Reload from "@/Components/other/reload"
import { getData, sendData } from "@/Components/other/function"

const PrefectGatePass = (props) => {
    const [requestGatePass, openRequestGatePass] = useState(false),
          [lstOption, setLstOption] = useState('req-current'),
          [reload, setReload] = useState(false),
          [reloadType, setReloadType] = useState(""),
          [reloadLabel, setReloadLabel] = useState("")

    const [data, setData] = useState({
        reason: "",
        other_reason: "",
    });
    const handleOption = (e) => {
        setLstOption(e.target.value)
    }
    const option = [
        {val: 'req-current', label: 'Current Requests'},
        {val: 'req-history', label: 'Previous Requests'}
    ]

    const setEvents = (i, type) => {
        let route = '',
            confirmTxt = '',
            confirm = false
        switch(type) {
            case 'confirm':
                route = `/gatepass/verify/${i}/confirm`
                confirmTxt = 'Comfirming the Gate Pass'
                confirm = true
                break
            case 'cancel':
                route = `/gatepass/verify/${i}/cancel`
                confirmTxt = 'Canceling the Gate Pass'
                break
            case 'view':
                setId(i)
                openViewAdmission(true)
                break
        }
        if(route != '') {
            loadRegister(true, 'text-wait', confirmTxt)
            getData(
                'post',
                route,
                {},
                (p)=>{},
                (confirm) ? successApprove : successDisapprove,
                (confirm) ? errorApprove : errorDisapprove
            )
        }
    }
    const successApprove = () => {
        loadRegister(true, 'success', 'Gate Pass Approved Successfully')
        removeLoad()
    }
    const successDisapprove = () => {
        loadRegister(true, 'success', 'Gate Pass Disapproved Successfully')
        removeLoad()
    }
    const errorApprove = () => {
        loadRegister(true, 'error', 'Failed to Approve Gate Pass')
        removeLoad()
    }
    const errorDisapprove = () => {
        loadRegister(true, 'error', 'Failed to Disapprove Gate Pass')
        removeLoad()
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
        <RequestGatePassModal
            close={requestGatePass}
            closeModal={openRequestGatePass}
            val={data}
            setter={setData}
            pd={["px-5", "py-7"]}
            isEnableOuterClose={true}
        />
        <AuthLayout user={props.user}>
            <div className="w-full py-10">
                <div className="w-full grid gap-10 relative">
                    <div className="flex justify-between items-center">
                        <h1 className="text-[1.7em]">
                            <b>Gate Pass</b>
                        </h1>
                    </div>
                    <div className="w-full grid gap-3">
                        <div>
                            <div className="h-[3rem] w-[15rem]">
                                <DropdownField
                                    list={option}
                                    val={lstOption}
                                    onChange={handleOption}
                                />
                            </div>
                        </div>
                        {(lstOption == 'req-current')
                        ?
                        <GatePassRequestList
                            list={props.gatepass_request_list} 
                            events={setEvents}
                        />
                        :
                        <GatePassList type={props.user.user_type} style={true} />}
                    </div>
                </div>
            </div>
        </AuthLayout>
        </>
    )
}
export default PrefectGatePass