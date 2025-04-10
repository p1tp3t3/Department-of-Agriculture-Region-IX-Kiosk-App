import UpModal from "./up-modal"
import FormTextfield from "../other/form-input"
import FormButton from "../other/button"
import './style.css'
import { useState, useRef, useEffect, useContext } from "react"
import ProfilePic from "../other/profile-pic"
import { sendData } from "../other/function"
import SearchUserBar from "../other/search-user-bar"
import CheckBoxButton from "../other/checkbox"

const IssueComplaintModal = (props) => {
    

    const [search, setSearch] = useState(""),
          [searchComplainant, setSearchComplainant] = useState(""),
          [isSearchFocus, focusSearch] = useState(false),
          [searchedComplainant, setSearchedComplainant] = useState(null),
          [searchedStudent, setSearchedStudent] = useState(null),
          [chck, isChck] = useState(false)
    
    useEffect(() => {
        if(searchedStudent != null) {
            props.setter((prev) => ({
                ...prev,
                subject: searchedStudent[0].user_id
            }))
        }else {
            props.setter((prev) => ({
                ...prev,
                subject: ''
            }))
        }
    }, [searchedStudent, props.val.subject])

    const canvasRef = useRef(null)

    const [picture_list, setPictureList] = useState([]),
          [req_picture_list, setReqPictureList] = useState([]),

          [video_list, setVideoList] = useState([]),
          [req_video_list, setReqVideoList] = useState([])

          
    const handleSearch = (e) => {
        const val = e.target.value;
        setSearch(val);
    };
    const handleSearchComplainant = (e) => {
        const val = e.target.value;
        setSearchComplainant(val);
    }
    
    const handleSubmit = (e) => {
        e.preventDefault()
        const concatFileList = req_picture_list.concat(req_video_list)
        const f = new FormData()

        f.append('complainant', props.val.complainant)
        f.append('subject', props.val.subject)
        f.append('complaint_description', props.val.complaint_description)


        concatFileList.forEach((file, index) => {
            f.append(`evidence[${index}]`, file);
        })

        props.reload(true, "text-wait", "Your Complaint is Generating");
        sendData(
            `/complaint/create`,
            f,
            success,
            error,
            props.setProgress
        );
    }
    const success = () => {
        props.reload(true, "success", "Complaint Generated Successfully");
        setTimeout(() => {
            props.reload(false);
        }, 3000);
    };
    const error = () => {
        props.reload(true, "error", "Failed to Generate Complaint");
        setTimeout(() => {
            props.reload(false);
        }, 3000);
    };
    const picChange = (e) => {
        const file = Array.from(e.target.files);
        const imageFiles = file.filter((f) => f.type.startsWith("image/"));

        const newImages = imageFiles.map((f) => ({
            src: URL.createObjectURL(f),
        }));

        setPictureList((prev) => [...prev, ...newImages]);
        setReqPictureList(file)
    }
    const vidChange = (e) => {
        const files = Array.from(e.target.files)
        const videoFiles = files.filter((file) => file.type.startsWith("video/"))
        const l = []
        videoFiles.forEach((file) => {
            const fileURL = URL.createObjectURL(file);
            generateThumbnail(fileURL, file);
        });
        setReqVideoList(files)
    }
    const generateThumbnail = (videoURL, file) => {
        const video = document.createElement("video");
        video.src = videoURL;
        video.crossOrigin = "anonymous";
        video.muted = true;
        video.currentTime = 1;
        video.style.display = "none";

        video.onloadeddata = () => {
            const canvas = canvasRef.current;
            if (!canvas) return;

            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

            const thumbnailURL = canvas.toDataURL("image/png");

            setVideoList((prev) => [...prev, { id: prev.length + 1, src: thumbnailURL, file: file }]);

            video.remove();
        }
    }
    const removeFile = (type, id) => {
        switch(type) {
            case 'pic':
                const newPicList = picture_list.filter((val, index) => index !== id)
                setPictureList(newPicList)
                break
            case 'vid':
                const newVidList = video_list.filter((val, index) => index !== id)
                setVideoList(newVidList)
                break
        }
    } 
    const getSearchedComplainant = (s) => {
        const f = props.student_list.filter((e, i) => e.id == s)
        setSearchedComplainant(f)
        setSearchComplainant('')
    }
    const getSearchedStudent = (s) => {
        const f = props.student_list.filter((e, i) => e.id == s)
        setSearchedStudent(f)
        setSearch('')
    }
    const lvl = [
        { val: 1, label: "1st Year" },
        { val: 2, label: "2nd Year" },
        { val: 3, label: "3rd Year" },
        { val: 4, label: "4th Year" },
    ]

    const minor = [
        {  value: 'v1', label: 'Possible-Offense-1' },
        {  value: 'v2', label: 'Possible-Offense-2' },
        {  value: 'v3', label: 'Possible-Offense-3' },
        {  value: 'v4', label: 'Possible-Offense-4' },
        {  value: 'v5', label: 'Possible-Offense-5' },
        {  value: 'v6', label: 'Possible-Offense-6' },
        {  value: 'v7', label: 'Possible-Offense-7' },
        {  value: 'v8', label: 'Possible-Offense-8' },
        {  value: 'v9', label: 'Possible-Offense-9' },
        {  value: 'v10', label: 'Possible-Offense-10' },

    ]
    const renderOffense = (s) => {
        const l = []
        let a = 0
        while(a < s) {
            l.push(<div>Offense 1</div>)
            a++
        }
        return l.map((e, i) => <span 
                                   key={i} 
                                   className="py-2 px-3 bg-red-300 rounded-md text-[0.8em] flex-grow-0 flex-shrink-0"
                                >
                                   {e}
                               </span>
        )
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
                    <h1><b>Who do you want to Complaint?</b></h1>
                </div>
                <div className="py-3 w-full">
                    <form onSubmit={handleSubmit} method="post">
                        <div className="grid gap-3">
                            {(props.user.user_type == 'prefect') &&
                            <div className="flex items-center gap-2">
                                <input type="checkbox" name="" id="direct-complaint" onClick={(e) => isChck(e.target.checked)} />
                                <label htmlFor="direct-complaint">Direct Complaint</label>
                            </div>}
                            <div className="grid gap-4">
                                {(!chck && props.user.user_type == 'prefect') &&
                                <div className="grid gap-2">
                                    <div className="w-full relative z-20">
                                        <SearchUserBar
                                            setSearch={setSearchComplainant}
                                            name="search_complainant"
                                            search={searchComplainant}
                                            isFocus={isSearchFocus}
                                            plc="Search User as the Complainant"
                                            focus={focusSearch}
                                            handleSearch={handleSearchComplainant}
                                            lim={5}
                                            list={props.all_users}
                                            def='User Not Found'
                                            withLink={false}
                                            click={getSearchedComplainant}
                                        />
                                    </div>
                                    <div className="grid gap-1">
                                        {(searchedComplainant) &&
                                        <>
                                        <div className="text-[0.8em]">Complainant:</div>
                                        <SubjectedStudent 
                                            src={`../user-assets/${searchedComplainant[0].username}/profile-${searchedComplainant[0].username}.jpg`}
                                            name={[searchedComplainant[0].first_name, searchedComplainant[0].last_name]}
                                            student={searchedComplainant[0].student}
                                            unselect={setSearchedComplainant}
                                        />
                                        </>}
                                    </div>
                                </div>}
                                <div className="grid gap-2">
                                    <div className="w-full relative z-10">
                                        <SearchUserBar
                                            setSearch={setSearch}
                                            name="search_student"
                                            search={search}
                                            isFocus={isSearchFocus}
                                            plc="Search Student for Subject to Complaint"
                                            focus={focusSearch}
                                            handleSearch={handleSearch}
                                            lim={5}
                                            list={props.student_list}
                                            def='Students Not Found'
                                            withLink={false}
                                            click={getSearchedStudent}
                                        />
                                    </div>
                                    <div className="grid gap-1">
                                        {(searchedStudent) &&
                                        <>
                                        <div className="text-[0.8em]">Subjected Student:</div>
                                        <SubjectedStudent 
                                            src={`../user-assets/${searchedStudent[0].username}/profile-${searchedStudent[0].username}.jpg`}
                                            name={[searchedStudent[0].first_name, searchedStudent[0].last_name]}
                                            student={searchedStudent[0].student}
                                            unselect={setSearchedStudent}
                                        />
                                        </>}
                                    </div>
                                </div>
                                {/**
                                 * <div>
                                    <div>
                                        <div>Student Possible Offenses</div>
                                        <div >
                                            <div className="w-full overflow-hidden overflow-y-auto h-[10rem]">
                                                <CheckBoxButton
                                                    name="possible_offense"
                                                    list={minor}
                                                    id={1}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                 */}
                                <div>
                                    <FormTextfield 
                                        label="Complaint Description" 
                                        name="complaint_description" 
                                        id="complaint_reason"
                                        type="textarea"
                                        val={props.val.complaint_description}
                                        change={props.change} 
                                        req={true}
                                        color={{ border: 'border-blue-700', bg: 'bg-gray-200' }} 
                                    />
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <div>Provide Strong Evidences (If Any)</div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="grid gap-2">
                                        <div className="text-[0.9em]">1 - 5 Pictures (jpg or png file only)</div>
                                        <div>
                                            {(picture_list.length != 0)
                                            ?
                                            <div className="grid gap-3">
                                                <label htmlFor="pic_file" className="bg-blue-500 text-white cursor-pointer w-[2rem] h-[2rem] rounded-full flex-shrink-0 grid place-items-center">
                                                    <i className="fa-solid fa-plus"></i>
                                                </label>
                                                <div className="flex gap-2 overflow-y-hidden overflow-x-auto pb-2">
                                                    {picture_list.map((e, i) => 
                                                        <div key={i}>
                                                            <File 
                                                                type='pic' 
                                                                i={i} 
                                                                removeFile={removeFile} 
                                                                src={e.src} 
                                                            />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            :
                                            <label htmlFor="pic_file" className="cursor-pointer h-[10rem] grid place-items-center border-[4px] border-gray-500 border-dashed rounded-lg">
                                                <div className="text-[0.8em]">
                                                    Upload Pictures Here Up To 1.5MB
                                                </div>
                                            </label>
                                            }
                                            <input 
                                                type="file" 
                                                className="hidden" 
                                                id="pic_file" 
                                                name="pic_evidence"
                                                accept="image/png, image/jpeg" 
                                                multiple 
                                                onChange={picChange} 
                                            />
                                        </div>
                                    </div>
                                    <div className="grid gap-2">
                                        <div className="text-[0.9em]">1 Video (mp4 or wav file only)</div>
                                        {(video_list.length != 0)
                                        ?
                                        <div className="grid gap-3">
                                            <label htmlFor="vid_file" className="bg-blue-500 text-white cursor-pointer w-[2rem] h-[2rem] rounded-full flex-shrink-0 grid place-items-center">
                                                <i className="fa-solid fa-plus"></i>
                                            </label>
                                            <div className="flex gap-2 overflow-y-hidden overflow-x-auto pb-2">
                                                {video_list.map((e, i) => 
                                                    <div key={i}>
                                                        <File 
                                                            type='vid' 
                                                            i={i} 
                                                            removeFile={removeFile} 
                                                            src={e.src} 
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        :
                                        <label htmlFor="vid_file" className="cursor-pointer h-[10rem] grid place-items-center border-[4px] border-gray-500 border-dashed rounded-lg">
                                            <div className="text-[0.8em]">
                                                Upload Videos Here Up To 40MB
                                            </div>
                                        </label>
                                        }
                                        <input 
                                            type="file" 
                                            className="hidden" 
                                            id="vid_file" 
                                            name="vid_evidence"
                                            accept="video/mp4, video/wav" 
                                            onChange={vidChange} 
                                        />
                                        <canvas ref={canvasRef} className="hidden"></canvas>
                                    </div>
                                </div>
                            </div>
                            <div className="w-full flex justify-end">
                                <FormButton label='Submit' type="submit" />
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </UpModal>
    )
}



const SubjectedStudent = (props) => {
    return (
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
                    <h1 className="text-[0.9em]">{`${props.student.program.name} ${props.student.year_level}`}</h1>
                </div>
            </div>
        </div>
    )
}


const File = (props) => {
    const t = (props.type == 'pic') ? 'pic' : 'vid'
    return (
        <div className="bg-gray-300 w-[5rem] h-[6rem] rounded-md overflow-hidden object-cover grid place-items-center relative p-1 flex-shrink-0">
            <div className="justify-self-end self-start z-10">
                <button 
                    type="button" 
                    className="bg-white w-[1.2rem] h-[1.2rem] rounded-full text-[0.8em]"
                    onClick={() => props.removeFile(t, props.i)}
                >
                    <i className="fa-solid fa-xmark"></i>
                </button>
            </div>
            <img src={props.src} alt="" srcset="" className="absolute" />
            {(t == 'pic')
            ?
            ''
            :
            <button type="button" className="cursor-default absolute w-[2rem] h-[2rem] text-white/80 bg-black/80 rounded-full z-10">
                <i className="fa-solid fa-play"></i>
            </button>}
        </div>
    )
}
export default IssueComplaintModal