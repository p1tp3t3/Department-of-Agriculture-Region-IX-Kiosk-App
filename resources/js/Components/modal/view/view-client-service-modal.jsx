import { useEffect, useRef, useState } from "react"
import ModalUp from "../effect/modal-up"
import { APICall } from "@/helpers/api-caller"

const ViewClientServiceModal = (props) => {
    const [data, setData] = useState(null)
    const scrollRef = useRef()

    useEffect(() => {
        if (props.open) {
            const t = setTimeout(() => scrollRef.current?.focus(), 0);
            new APICall({
                link: `/api/service/${props.serviceId}`,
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
            title={<p className="text-[1.5em]">{data?.name}</p>}
            modaClassName="w-[46rem]"
        >
            <div className="grid gap-5">
                <div className="text-[1em] text-justify">
                    {data?.description}
                </div>
                <div>
                    <iframe src={data?.pdf_file && `/services/${data.pdf_file}`} frameborder="0" className="w-full h-[50rem]"></iframe>
                </div>
            </div>
        </ModalUp>
    )
}


export default ViewClientServiceModal