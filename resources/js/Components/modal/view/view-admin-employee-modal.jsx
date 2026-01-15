import NormalLoader from "@/Components/loader/normal-loader"
import ModalUp from "../effect/modal-up"

const ViewAdminEmployeeModal = (props) => {
    return (
        <ModalUp
            open={props.open}
            title="Employee Profile"
            onClose={props.onClose}
            modaClassName="w-[40rem]"
        >
            <div>
                employee profile
                {props.open &&
                <NormalLoader size={3}/>}
            </div>
        </ModalUp>
    )
}

export default ViewAdminEmployeeModal