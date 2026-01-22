import ModalUp from "../effect/modal-up"

const ViewAdminServiceModal = (props) => {
    return (
        <ModalUp
            open={props.open}
            onClose={props.onClose}
            title='Service Details'
            modaClassName="w-[40rem]"
        >
            <div> 
                view admin service modal
            </div>
        </ModalUp>
    )
}

export default ViewAdminServiceModal