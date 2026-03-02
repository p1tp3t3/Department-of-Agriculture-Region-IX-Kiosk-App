import { useEffect, useState } from "react"
import ModalUp from "../effect/modal-up"
import { APICall } from "@/helpers/api-caller"
import NormalLoader from "@/Components/loader/normal-loader"

const ViewClientFloorModal = (props) => {
    const [data, setData] = useState(null)

    useEffect(() => {
        if(props.open) {
            new APICall({
                link: `/api/floor-directory/${props.id}`,
                setter: setData,
            }).fetch()
        }else {
            setData(null)
        }
    }, [props.open])

    return (
        <ModalUp
            open={props.open}
            onClose={props.onClose}
            modaClassName="w-[50rem]"
        >
            <div>
                view floor modal
                <NormalLoader size={10} />
            </div>
        </ModalUp>
    )
}

export default ViewClientFloorModal