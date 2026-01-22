import ModalUp from "../effect/modal-up"

const ViewClientFloorModal = (props) => {
    return (
        <ModalUp
            open={props.open}
            onClose={props.onClose}
            modaClassName="w-[50rem]"
        >
            <div>
                view floor modal
            </div>
        </ModalUp>
    )
}

export default ViewClientFloorModal