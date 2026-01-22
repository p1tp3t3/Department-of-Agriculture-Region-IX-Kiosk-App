import ModalUp from "../../effect/modal-up"

const AddNewsModal = (props) => {
    return (
        <ModalUp
            open={props.open}
            onClose={props.onClose}
            title='Add New Announcement'
            modaClassName="w-[40rem]"
        >
            <div>
                add news modal
            </div>
        </ModalUp>
    )
}

export default AddNewsModal