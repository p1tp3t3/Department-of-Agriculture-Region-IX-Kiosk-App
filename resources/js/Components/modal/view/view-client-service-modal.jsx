import { useEffect, useState } from "react"
import ModalUp from "../effect/modal-up"
import { APICall } from "@/helpers/api-caller"

const ViewClientServiceModal = (props) => {
    const [data, setData] = useState(null)

    useEffect(() => {
        if (props.open) {
            //fetch data here
            new APICall({
                link: `/service/view/${props.serviceId}`,
                method: 'GET',
                setter: setData,
                onSuccess: (res) => {
                    console.log("Fetched service data: ", res)
                },
                onError: (err) => {
                    console.log("Error fetching service data: ", err)
                }
            }).fetch()
        }
     }, [props.open])
    return (
        <ModalUp
            open={props.open}
            onClose={props.onClose}
            title={<p className="text-[1.4em]">Client Service Details</p>}
            modaClassName="w-[46rem]"
        >
            <div className="grid gap-5">
                <div className="text-[1.1em] text-justify">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores libero, pariatur aliquid necessitatibus distinctio temporibus quos aut optio illum voluptatum cupiditate, doloremque, a exercitationem! Nihil molestiae praesentium excepturi beatae nobis.
                </div>
                <div>
                    <iframe src="https://link.springer.com/content/pdf/bfm:978-1-4842-3207-1/1" frameborder="0" className="w-full h-[50rem]"></iframe>
                </div>
            </div>
        </ModalUp>
    )
}


export default ViewClientServiceModal