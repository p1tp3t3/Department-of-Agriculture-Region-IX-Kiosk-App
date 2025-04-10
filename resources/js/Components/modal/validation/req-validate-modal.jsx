import AlertModal from "../alert-modal";

const ReqValidationModal = (props) => {
    return (
        <AlertModal>
            <div>
                <div>
                    <h1>{props.label}</h1>
                </div>
                <div className="">
                    {/**{Object.entries(btn).map(([k, v]) => <button onClick={v}>{k}</button>)} */}
                </div>
            </div>
        </AlertModal>
    )
}
export default ReqValidationModal