import UpModal from "./up-modal"

const ViewReferralModal = (props) => {
    return (
        <UpModal
            close={props.close} 
            closeModal={props.closeModal}
            isEnableOuterClose={props.isEnableOuterClose}
            pd={props.pd}
            bgColor='bg-white'
            w='w-[40rem]'> 
            <div>
                view referral
            </div>
        </UpModal>
    )
}
export default ViewReferralModal