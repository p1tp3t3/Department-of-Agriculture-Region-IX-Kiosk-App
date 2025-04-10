import AuthLayout from "@/Layouts/auth-layout"
import Calendar from "@/Components/schedule/calendar"
import { useState, useEffect } from "react"
import ViewAppointmentRequestModal from "@/Components/modal/view-appointment-request-modal"
import AppointmentModal from "@/Components/modal/set-appointment-modal"
import AppointmentHistoryModal from "@/Components/modal/appointment-history-modal"
import AppointmentRequestList from "@/Components/list/appointment-request-list"
import ScheduledUserModal from "@/Components/modal/view-scheduled-user-modal"
import { configBroadcast, getData } from "@/Components/other/function"
import Reload from "@/Components/other/reload"
import ValidationModal from "@/Components/modal/validation/validate-modal"

const PrefectAppointment = (props) => {
    const [appoint, openAppoint] = useState(false),
          [formLabel, setFormLabel] = useState(''),

          [validation, openValidation] = useState(false),
          [valid, isValid] = useState(false),

          [validationLabel, setValidationLabel] = useState(''),
    
          [mY, setMonthYear] = useState(''),
          [history, openHistory] = useState(false),
          [scheduledUser, openScheduledUser] = useState(false),

          [request, openAppointmentRequest] = useState(false),
          [reqId, setReqId] = useState(""),

          [reload, setReload] = useState(false),
          [reloadType, setReloadType] = useState(""),
          [reloadLabel, setReloadLabel] = useState(""),

          [appointmentRequest, setAppointmentRequestList] = useState(props.appointment_request_list),
          [appointment, setAppointmentList] = useState(props.appointment_list),

          [date, setDate] = useState('')

    useEffect(() => {
        configBroadcast(
            'private', 
            `appointment.${props.user.id}.request`, 
            'request appointment',
            'AppointmentRequest', 
            (event) => {
                setAppointmentRequestList((event.response != null) ? event.response : appointmentRequest)
            }
        )
    }, [])
    const openAppointmentModal = (date) => {
        openAppoint(true)
        setDate(date)
        setFormLabel(`Schedule for ${new Date(date).toDateString()} Appointment`)
    }
    const openAppointmentRequestModal = (i) => {
        openAppointmentRequest(true)
        setReqId(i)
    }
    const setRequestActionEvent = (type, id) => {
        let route = '',
            res = ''
        switch(type) {
            case 'schedule':
                route = `/prefect/appointment/req/confirm/sched/${id}`
                res = 'Scheduling for Appointment'
                break
            case 'reschedule':
                route = `/prefect/appointment/req/confirm/resched/${id}`
                res = 'Rescheduling an Appointment'
                break
            case 'cancel':
                route = `/prefect/appoitnment/req/confirm/cancel/${id}`
                res = 'Canceling Appointment'
                break
        }
        loadRegister(true, "text-wait", `${res}. Please Wait`)
        getData(
            'post', 
            route,
            { month_year: mY },
            setter,
            ((type == 'schedule') 
            ? successSched 
            : (type == 'reschedule') 
              ? successResched 
              : successCancel) ,
            error
        )
    }
    const cancelAppointmentRequest = (i) => {
        getData(
            'post',
            `/prefect/appointment/req/cancel/${id}`,
            { month_year: mY },
            successCancelRequest,
            error
        )
    }
    const setter = (e) => {
        setAppointmentRequestList(e.appointment_request)
        setAppointmentList(e.appointment_list)
    }
    const successSched = () => {
        loadRegister(true, "success", 'New Appointment Created Successfully')
        removeLoadingScreen()
    }
    const successResched = () => {
        loadRegister(true, "success", 'Appointment Rescheduled Successfully')
        removeLoadingScreen()
    }
    const successCancel = () => {
        loadRegister(true, "success", 'Appointment Canceled Successfully')
        removeLoadingScreen()
    }
    const successCancelRequest = (e) => {
        loadRegister(true, "success", 'Request Canceled Successfully')
        removeLoadingScreen(e)
    }
    const error = () => {
        loadRegister(true, "error", 'There was an Error. Please Try Again')
        removeLoadingScreen()
    }
    const removeLoadingScreen = () => {
        setTimeout(() => {
            loadRegister(false)
        }, 3000)
    }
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
        <ValidationModal 
            close={validation} 
            closeModal={openValidation} 
            pd={['px-5', 'py-3']}
            isEnableOuterClose={false} 
            label="Are You Sure You Want To Schedule Your Appointment"
            btn={[
                { Schedule: () => {
                    isValid(true)
                    openValidation(false)
                } },
                { Cancel: () => openValidation(false) }
            ]}
        />
        <ViewAppointmentRequestModal 
            close={request} 
            id={reqId}
            closeModal={openAppointmentRequest} 
            pd={['px-10', 'py-5']}
            isEnableOuterClose={true} 
        />
        <ScheduledUserModal 
            close={scheduledUser} 
            closeModal={openScheduledUser} 
            pd={['px-3', 'py-1']}
            isEnableOuterClose={true} 
        />
        <AppointmentHistoryModal 
            close={history} 
            closeModal={openHistory} 
            pd={['px-5', 'py-3']}
            isEnableOuterClose={true} 
        />
        <AppointmentModal 
            label={formLabel}
            close={appoint} 
            closeModal={openAppoint} 
            pd={['px-5', 'py-7']}
            isEnableOuterClose={true} 
            date={date}
            id={props.user.id}
            user_type={props.user.user_type}
            student_parent_list={props.student_parent_list}
            openValidation={openValidation}
            valid={valid}
            isValid={isValid}
        />
        <AuthLayout user={props.user}>
            <div className="w-full py-10 grid gap-10 relative">
                <div className="flex w-full justify-between items-center">
                    <h1 className="text-[1.7em]"><b>Appointment</b></h1>
                    <div className="flex gap-2">
                        <button 
                            type="button"
                            className="px-4 py-2 bg-blue-700 text-[0.9em] text-white rounded"
                            onClick={() => openHistory(true)}>
                            Appointment History
                        </button>
                    </div>
                </div>
                <div className="flex gap-7 bg-white p-5 rounded-lg shadow-md shadow-black/20">
                    <div className="w-full">
                        <h1 className="text-[1.1em]"><b>Calendar</b></h1>
                        <Calendar 
                            type='appointment-list'
                            mY={mY}
                            setMY={setMonthYear}
                            list={appointment}
                            setter={setAppointmentList}
                            event={[openScheduledUser, openAppointmentModal]} 
                        />
                    </div>
                    <div className="w-[18rem] flex-shrink-0">
                        <AppointmentRequestList 
                            list={appointmentRequest} 
                            event={[openAppointmentRequestModal, setRequestActionEvent, cancelAppointmentRequest]} 
                        />
                    </div>
                </div>
            </div>
        </AuthLayout>
        </>
    )
}
export default PrefectAppointment