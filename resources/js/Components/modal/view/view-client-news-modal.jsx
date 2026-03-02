import ModalUp from "../effect/modal-up"

const ViewClientNewsModal = (props) => {
    return (
        <ModalUp
            open={props.open}
            onClose={props.onClose}
            modaClassName="w-[50rem]"
        >
            <div>
                <iframe src={props.src} frameborder="0"></iframe>
            </div>
        </ModalUp>
    )
}

export default ViewClientNewsModal