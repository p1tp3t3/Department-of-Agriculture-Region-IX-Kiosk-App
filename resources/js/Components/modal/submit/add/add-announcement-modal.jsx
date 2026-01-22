import ModalUp from "../../effect/modal-up"

const AddAnnouncementModal = (props) => {
    return (
        <ModalUp
            open={props.open}
            onClose={props.onClose}
            title='Add New Announcement'
            modaClassName="w-[40rem]"
        >
            <div>
                add announcement modal
            </div>
        </ModalUp>
    )
}

export default AddAnnouncementModal