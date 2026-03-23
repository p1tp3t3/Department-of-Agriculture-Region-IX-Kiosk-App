import ImgCarousel from "@/Components/other/img-carousel"
import OverviewLayout from "@/Layouts/overview-layout"

const BasicInfo = (props) => {
    const orgInfo = props.org_info
    return (
        <OverviewLayout>
            <div>
                <section className="grid gap-5">
                    <div className="">  
                        <div className="w-full h-[25rem] flex-shrink-0 rounded-lg shadow bg-white flex flex-col gap-5 p-5 overflow-x-hidden overflow-y-auto">
                            <div>
                                <h1 className="font-bold text-[1.5em]">About The Department of Agriculture Region IX</h1>
                            </div>
                            <div className="text-[1em] text-justify whitespace-pre-line">
                                {orgInfo?.about}
                            </div>
                        </div>
                    </div>
                    <div className="w-full space-y-3">
                        <InfoSection title='Vision' description={orgInfo?.vision} />
                        <InfoSection title='Mission' description={orgInfo?.mission} />
                        <InfoSection title='Mandate' description={orgInfo?.mandate} />
                    </div>
                </section>
            </div>
        </OverviewLayout>
    )
}

const InfoSection = ({ title, description }) => {
    return (
        <div className="p-5 bg-white border-l-[5px] border-l-green-500 space-y-3">
            <h1 className="text-[2em] font-bold">{title}</h1>
            <p className="whitespace-pre-line">{description}</p>
        </div>
    )
}

export default BasicInfo