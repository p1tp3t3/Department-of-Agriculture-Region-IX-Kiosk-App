import UpModal from "./up-modal"
import FormTextfield from "../other/form-input"
import FormButton from "../other/button"
import { useState, useEffect, useContext } from "react"
import { change, getData, sendData } from "../other/function"
import { router } from "@inertiajs/react";
import SearchUserBar from "../other/search-user-bar"
import AuthContext from "@/context-provider/auth-provider"
import ProfilePic from "../other/profile-pic"



const AppointmentModal = (props) => {
        
    const [appoint, setAppointment] = useState({
        user_id: props.id,
        type: 'schedule',
        appointment_title: '',
        date_appoint: props.date,
        time_start: '',
        reason: ''
    })
    useEffect(() => {
        const date = new Date(props.date)
        const formattedDate = date.getFullYear() + "-" + 
                              String(date.getMonth() + 1).padStart(2, "0") + "-" + 
                              String(date.getDate()).padStart(2, "0");
        setAppointment((prev) => ({
            ...prev,
            date_appoint: formattedDate
        }))
    }, [appoint.date_appoint, props.date])

    const [search, setSearch] = useState(""),
          [isSearchFocus, focusSearch] = useState(false),
          [searchedStudentParent, setSearchedStudentParent] = useState(null)
    
    const handleChange = (e) => {
        change(e, setAppointment)
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        sendData('/appointment/request', appoint, ()=>{}, (err)=>{console.error(err)})
    }
    const getSearchedStudentParent = (s) => {
        const f = props.student_parent_list.filter((e, i) => e.id == s)
        setSearchedStudentParent(f)
        setSearch('')
        setAppointment((prev) => ({
            ...prev,
            user_id: f[0].user_id
        }))
    }
    const handleSearch = (e) => {
        const val = e.target.value;
        setSearch(val);
    };
    const unselect = () => {
        setSearchedStudentParent(null)
        setAppointment((prev) => ({
            ...prev,
            user_id: props.id
        }))
    }
    return (
        <UpModal 
            close={props.close} 
            closeModal={props.closeModal}
            isEnableOuterClose={props.isEnableOuterClose}
            pd={props.pd}
            bgColor='bg-white'
            w='w-[30rem]'> 
            <div className="w-full">
                <form method="post" onSubmit={handleSubmit}>
                    <div className="grid gap-3">
                        <div className="text-[1.2em] pb-5">
                            <h1><b>Appointment for {new Date(props.date).toDateString()}</b></h1>
                        </div>
                        {(props.user_type == 'prefect') &&
                        <div className="grid gap-2">
                            <div className="w-full relative z-10">
                                <SearchUserBar
                                    setSearch={setSearch}
                                    name="search_student_parent"
                                    search={search}
                                    isFocus={isSearchFocus}
                                    plc="Search Student / Parent Name"
                                    focus={focusSearch}
                                    handleSearch={handleSearch}
                                    list={props.student_parent_list}
                                    lim={5}
                                    def='Student / Parent Not Found'
                                    withLink={false}
                                    click={getSearchedStudentParent}
                                />
                            </div>
                            <div>
                                {searchedStudentParent &&
                                <AppointedUser 
                                    name={[searchedStudentParent[0].first_name, searchedStudentParent[0].last_name]}
                                    src={`../user-assets/${searchedStudentParent[0].username}/profile-${searchedStudentParent[0].username}.jpg`}
                                    user_type={searchedStudentParent[0].user_type}
                                    unselect={unselect}
                                />}
                            </div>
                        </div>}
                        <div>
                            <div className="w-full">
                                <FormTextfield 
                                    label="Time to Appoint" 
                                    name="time_start" 
                                    type="time"
                                    val={appoint.time_start}
                                    change={handleChange} 
                                    req={true}
                                    color={{ border: 'border-blue-700', bg: 'bg-gray-200' }} />
                            </div>
                            <FormTextfield 
                                label="Reason to Appoint" 
                                name="reason" 
                                type="textarea"
                                val={appoint.reason}
                                change={handleChange}   
                                req={true}
                                color={{ border: 'border-blue-700', bg: 'bg-gray-200' }} />
                        </div>
                        <div className="flex justify-end w-full">
                            <FormButton type='submit' label='Appoint' />
                        </div>
                    </div>
                </form>
            </div>
        </UpModal>
    )
}
const AppointedUser = (props) => {
    return (
        <div className="grid relative">
            <div className="absolute">
                <button 
                    type="button" 
                    className="bg-gray-300 relative top-[-0.3rem] z-[5] w-[1.2rem] h-[1.2rem] rounded-full text-[0.8em]"
                    onClick={() => props.unselect()}
                >
                    <i className="fa-solid fa-xmark"></i>
                </button>
            </div>
            <div className="flex gap-2">
                <div>
                    <ProfilePic 
                        activeBorderColor='border-white border-[3px]'  
                        src={props.src} 
                        size={2.5} 
                    />
                </div>
                <div className="text-[0.8em]">
                    <h1 className="text-[1.2em]"><b>{`${props.name[0]} ${props.name[1]}`}</b></h1>
                    <h1 className="text-[0.9em]">{`${props.user_type}`}</h1>
                </div>
            </div>
        </div>
    )
}
export default AppointmentModal