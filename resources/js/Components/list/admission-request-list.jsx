import { readableDate } from "../other/function"
import ProfilePic from "../other/profile-pic"

const AdmissionRequestList = (props) => {
    return (
        <div className={props.style && "w-full px-5 py-3 bg-white rounded-md shadow-black/20 shadow-sm"}>
            <table className="w-full border-collapse">
                <thead className="border-b-[1px] border-gray-400">
                    <th className="py-3">#</th>
                    <th className="py-3">Student</th>
                    <th className="py-3">Request Since</th>
                    <th className="py-3">Action</th>
                </thead>
                <tbody>
                    {(props.list != null) &&
                     props.list.map((e, i) => <Row data={e} events={props.events} />)}
                </tbody>
            </table>
        </div>
    )
}
const Row = (props) => {
    const btn = "px-2 py-1 text-[0.8em] text-white rounded-md"
    const path = window.location.pathname.includes('prefect') ? '../' : '../../'

    return (
        <tr>
            <td className="py-2">
                1
            </td>
            <td className="py-2">
                <div className="flex gap-2 w-full">
                    <div>
                        <ProfilePic 
                            src={`${path}user-assets/${props.data.user.username}/profile-${props.data.user.username}.jpg`}
                            size={2} 
                        />
                    </div>
                    <div className="w-full grid gap-2">
                        <div>
                            <div className="text-[0.9em]"><b>{`${props.data.user.first_name} ${props.data.user.last_name}`}</b></div>
                            <div className="text-[0.8em]">{`${props.data.user.username}`}</div>
                        </div>
                    </div>
                </div>
            </td>
            <td className="py-2">
                {readableDate(props.data.created_at)}
            </td>
            <td className="py-2 flex gap-2">
                <button 
                    type="button"
                    onClick={() => props.events(props.data.id, 'view')}>
                    <i className="fa-solid fa-eye"></i>
                </button>
                <button 
                    type="button" 
                    className={`${btn} bg-green-500`}
                    onClick={() => props.events(props.data.id, 'confirm')}>
                    Approve
                </button>
                <button 
                    type="button" 
                    className={`${btn} bg-red-500`}
                    onClick={() => props.events(props.data.id, 'cancel')}>
                    Disapprove
                </button>
            </td>
        </tr>
    )
}

export default AdmissionRequestList