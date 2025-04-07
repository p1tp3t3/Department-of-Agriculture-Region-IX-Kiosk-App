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
                    <Row />
                    <Row />
                    <Row />
                    <Row />
                </tbody>
            </table>
        </div>
    )
}
const Row = (props) => {
    const btn = "px-2 py-1 text-[0.8em] text-white rounded-md"

    return (
        <tr>
            <td className="py-2">
                1
            </td>
            <td className="py-2">
                <div className="flex gap-2 w-full">
                    <div>
                        <ProfilePic size={2} />
                    </div>
                    <div className="w-full grid gap-2">
                        <div>
                            <div className="text-[0.9em]"><b>User's name</b></div>
                            <div className="text-[0.8em]">Username</div>
                        </div>
                    </div>
                </div>
            </td>
            <td className="py-2">
                yesterday
            </td>
            <td className="py-2 flex gap-2">
                <button type="button">
                    <i className="fa-solid fa-eye"></i>
                </button>
                <button type="button" className={`${btn} bg-green-500`}>
                    Approve
                </button>
                <button type="button" className={`${btn} bg-red-500`}>
                    Disapprove
                </button>
            </td>
        </tr>
    )
}

export default AdmissionRequestList