import UpModal from "./up-modal"
import { useState, useContext } from "react"
import FormButton from "../other/button"
import ProfilePic from "../other/profile-pic"
import FormTextfield from "../other/form-input"
import { change, sendData } from "../other/function"
import SearchUserBar from "../other/search-user-bar"
import AuthContext from "@/context-provider/auth-provider"



const CallInModal = (props) => {
    const { usr } = useContext(AuthContext)
    const [search, setSearch] = useState(""),
          [isSearchFocus, focusSearch] = useState(false),
          [searchedStudent, setSearchedStudent] = useState(null),
          [data, setData] = useState({
              'sender_id': usr.user_id,
              'receiver_id': '',
              'call_in_reason': '',
              'notify_program_head' : false,
              'notify_faculty': false
          })

    const handleSearch = (e) => {
        const val = e.target.value;
        setSearch(val);
    };
    const handleChange = (e) => {
        change(e, setData)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        sendData(
            `/prefect/call-in`,
            data,
            ()=>{},
            ()=>{},
        )
    }
    const handleCheck = (e) => {
        const name = e.target.name,
              value = e.target.checked
        setData((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    const getSearchedStudent = (s) => {
        const f = props.student_list.filter((e, i) => e.id == s)
        setSearchedStudent(f)
        setData((prev) => ({
            ...prev,
            receiver_id: f[0].user_id
        }))
        setSearch('')
    }
    return (
        <UpModal
            close={props.close}
            pd={["px-10", "py-4"]}
            isEnableOuterClose={props.close}
            closeModal={props.closeModal}
            bgColor="bg-white"
            w="w-[40rem]"
        >
            <div className="w-full">
                <div className="pt-3 text-[1.2em]">
                    <h1><b>Who do you want to Call In?</b></h1>
                </div>
                <div className="py-3 w-full">
                    <form action="" method="post" onSubmit={handleSubmit}>
                        <div className="grid gap-3">
                            <div className="w-full relative z-10">
                                <SearchUserBar
                                    setSearch={setSearch}
                                    name="search_call_in_student"
                                    search={search}
                                    isFocus={isSearchFocus}
                                    plc="Search Student Full Name"
                                    focus={focusSearch}
                                    handleSearch={handleSearch}
                                    lim={5}
                                    list={props.student_list}
                                    def='Students Not Found'
                                    withLink={false}
                                    click={getSearchedStudent}
                                />
                            </div>
                            <div>
                                {(searchedStudent) &&
                                <SelectedCallInStudent 
                                    src={`../user-assets/${searchedStudent[0].username}/profile-${searchedStudent[0].username}.jpg`}
                                    name={[searchedStudent[0].first_name, searchedStudent[0].last_name]}
                                    student={searchedStudent[0].student}
                                    unselect={setSearchedStudent}
                                />}
                            </div>
                            <div>
                                <FormTextfield 
                                    label="Call in Description" 
                                    name="call_in_reason" 
                                    id="call_in_reason"
                                    type="textarea"
                                    val={data.call_in_reason}
                                    change={handleChange} 
                                    req={true}
                                    color={{ border: 'border-blue-700', bg: 'bg-gray-200' }} 
                                />
                            </div>
                            <div>
                                <div className="grid gap-2">
                                    <div className="flex gap-2 items-center text-[0.8em]">
                                        <input 
                                            type="checkbox" 
                                            name="notify_program_head" 
                                            id="notify_program_head"
                                            value={data.notify_program_head}
                                            onChange={handleCheck} 
                                        />
                                        <label htmlFor="notify_program_head">Notify Program Head</label>
                                    </div>
                                    <div className="flex gap-2 items-center text-[0.8em]">
                                        <input 
                                            type="checkbox" 
                                            name="notify_faculty" 
                                            id="notify_faculty"
                                            value={data.notify_faculty}
                                            onChange={handleCheck}  
                                        />
                                        <label htmlFor="notify_faculty">Notify Faculty</label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full flex justify-end">
                            <FormButton label='Call In' type="submit" />
                        </div>
                    </form>
                </div>
            </div>
        </UpModal>
    )
}
const SelectedCallInStudent = (props) => {
    return (
        <>
        <div className="text-[0.8em]">Call In:</div>
        <div className="grid relative">
            <div className="absolute">
                <button 
                    type="button" 
                    className="bg-gray-300 relative top-[-0.3rem] z-[5] w-[1.2rem] h-[1.2rem] rounded-full text-[0.8em]"
                    onClick={() => props.unselect(null)}
                >
                    <i className="fa-solid fa-xmark"></i>
                </button>
            </div>
            <div className="flex items-center gap-2">
                <div>
                    <ProfilePic 
                        activeBorderColor='border-white border-[3px]'  
                        src={props.src} 
                        size={2.5} 
                    />
                </div>
                <div className="text-[0.8em]">
                    <h1 className="text-[1.2em]"><b>{props.name[0] + ' ' + props.name[1]}</b></h1>
                    <h1 className="text-[0.9em]">BSML 2</h1>
                </div>
            </div>
        </div>
        </>
    )
}
export default CallInModal