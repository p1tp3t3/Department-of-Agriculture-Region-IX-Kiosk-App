import UpModal from "./up-modal"

const ViewViolationModal = (props) => {
    return (
        <UpModal
            close={props.close} 
            closeModal={props.closeModal}
            isEnableOuterClose={props.isEnableOuterClose}
            pd={props.pd}
            bgColor='bg-white'
            w='w-[40rem]'> 
            <div>
                view violation modal
            </div>
        </UpModal>
    )
}
export default ViewViolationModal