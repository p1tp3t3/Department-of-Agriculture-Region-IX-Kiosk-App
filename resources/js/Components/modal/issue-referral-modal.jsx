import UpModal from "./up-modal"
import SearchUserBar from "../other/search-user-bar"
import ProfilePic from "../other/profile-pic"
import FormTextfield from "../other/form-input"
import FormButton from "../other/button"
import { useState, useEffect } from "react"
import { change, sendData } from "../other/function"

const IssueReferralModal = (props) => {
    const [search, setSearch] = useState(""),
          [isSearchFocus, focusSearch] = useState(false),
          [searchedStudent, setSearchedStudent] = useState(null)

    const handleSearch = (e) => {
        const val = e.target.value;
        setSearch(val);
    };

    const handleSubmit = (e) => {
        e.preventDefault()
        props.reload(true, "text-wait", "Your Referral is Generating");
        sendData(
            '/referral/create',
            props.val,
            success,
            error,
        )
    }
    const success = () => {
        props.reload(true, "success", "Referral Created Successfully");
        removeReload()
    }
    const error = () => {
        props.reload(true, "error", "Failed to Generate Referral");
        removeReload()
    }
    const removeReload = () => {
        setTimeout(() => {
            props.reload(false);
        }, 3000);
    }
    const getSearchedStudent = (s) => {
        const f = props.student_list.filter((e, i) => e.id == s)
        setSearchedStudent(f)
        setSearch('')
        props.setter((prev) => ({
            ...prev,
            referred_student_id: f[0].user_id
        }))
    }
    const handleChange = (e) => {
        change(e, props.setter)
    }
    return (
        <UpModal
            close={props.close}
            pd={["px-10", "py-4"]}
            isEnableOuterClose={props.close}
            closeModal={props.closeModal}
            bgColor="bg-white"
            w="w-[40rem]">
            <div className="w-full">
                <div className="pt-3 text-[1.2em]">
                    <h1><b>Who do you want to Refer?</b></h1>
                </div>
                <div className="py-3 w-full">
                    <form onSubmit={handleSubmit} method="post">
                        <div className="grid gap-3">
                            <div className="w-full relative z-10">
                                <SearchUserBar
                                    setSearch={setSearch}
                                    name="search_referred_student"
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
                                <SelectedReferStudent 
                                    src={`../user-assets/${searchedStudent[0].username}/profile-${searchedStudent[0].username}.jpg`}
                                    name={[searchedStudent[0].first_name, searchedStudent[0].last_name]}
                                    student={searchedStudent[0].student}
                                    unselect={setSearchedStudent}
                                />}
                            </div>
                            <div>
                                <FormTextfield 
                                    label="Reason to Refer" 
                                    name="referral_reason" 
                                    id="referral_reason"
                                    type="textarea"
                                    val={props.val.referral_reason}
                                    change={handleChange} 
                                    req={true}
                                    color={{ border: 'border-blue-700', bg: 'bg-gray-200' }} 
                                />
                            </div>
                            <div className="grid justify-end">
                                <FormButton type="submit" label="Submit" />
                            </div>
                        </div>
                    </form>
                </div>
            </div>        
        </UpModal>
    )
}
const SelectedReferStudent = (props) => {
    return (
        <>
        <div className="text-[0.8em]">Referred Student:</div>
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
                    <h1 className="text-[0.9em]">{props.student.program.name} {props.student.year_level}</h1>
                </div>
            </div>
        </div>
        </>
    )
}
export default IssueReferralModal