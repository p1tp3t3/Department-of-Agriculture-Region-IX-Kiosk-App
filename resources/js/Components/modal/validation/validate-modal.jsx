import AlertModal from "../alert-modal"

const ValidationModal = (props) => {
    return (
        <AlertModal
            close={props.close}
            pd={["px-10", "py-4"]}
            isEnableOuterClose={props.close}
            closeModal={props.closeModal}
            bgColor="bg-white"
            w="w-[30rem]">
            <div className="w-full grid gap-2">
                <div>
                    <h1>{props.label}</h1>
                </div>
                <div className="flex justify-end gap-2">
                    {props.btn.map((action, index) => {
                        const key = Object.keys(action)[0];
                        const value = action[key];

                        return (
                            <button key={index} onClick={value}>
                                {key} 
                            </button>
                        )
                    })}
                </div>
            </div>
        </AlertModal>
    )
}
export default ValidationModal