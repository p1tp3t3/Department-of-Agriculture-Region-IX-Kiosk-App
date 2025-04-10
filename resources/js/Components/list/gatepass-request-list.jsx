import { readableDate } from "../other/function"
import ProfilePic from "../other/profile-pic"
import { useState } from "react"

const GatePassRequestList = (props) => {
    return (
        <div className="w-full px-5 py-3 bg-white rounded-md shadow-black/20 shadow-sm">
            <table className="w-full border-collapse">
                <thead className="border-b-[1px] border-gray-400">
                    <th className="py-3 text-start">No.</th>
                    <th className="py-3 text-start">User</th>
                    <th className="py-3 flex gap-4 items-center">
                        <div>Request Since</div>
                        <div className="flex-shrink-0">
                            <button
                                type="button"
                                className="w-[1.5rem] h-[1.5rem] text-[0.8em] rounded-full hover:bg-gray-300"
                                onClick={() => {}}
                            >
                                <i className="fa-solid fa-arrow-up"></i>
                            </button>
                        </div>
                    </th>
                    <th className="py-3 text-start">Action</th>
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
    return (
        <tr>
            <td className="py-2 text-[0.9em]">
                {props.data.id}
            </td>
            <td className="py-2">
                <div className="flex gap-5 items-center">
                    <ProfilePic
                        size={2.5}
                        src={`../user-assets/${props.data.user.username}/profile-${props.data.user.username}.jpg`}
                    />
                    <div>
                        <h1 className="text-[0.9em] font-[900]">{`${props.data.user.first_name} ${props.data.user.last_name}`}</h1>
                        <p className="text-[0.7em]">{`${props.data.user.username}`}</p>
                    </div>
                </div>
            </td>
            <td className="py-2 text-[0.9em]">
                {readableDate(props.data.created_at)}
            </td>
            <td className="py-2 text-[0.9em] flex gap-2">
                <button type="button">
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
export default GatePassRequestList