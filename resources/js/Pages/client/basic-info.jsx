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
                            <div className="text-[1em] text-justify">
                                {orgInfo.about}
                            </div>
                        </div>
                    </div>
                    <div className="w-full space-y-3">
                        <InfoSection title='Vision' description='Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque, quidem esse! Sequi pariatur libero quas blanditiis excepturi, ullam voluptatem tenetur dicta provident tempore ex debitis illum fugit ipsum atque aperiam.' />
                        <InfoSection title='Mission' description='Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque, quidem esse! Sequi pariatur libero quas blanditiis excepturi, ullam voluptatem tenetur dicta provident tempore ex debitis illum fugit ipsum atque aperiam.' />
                        <InfoSection title='Mandate' description='Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque, quidem esse! Sequi pariatur libero quas blanditiis excepturi, ullam voluptatem tenetur dicta provident tempore ex debitis illum fugit ipsum atque aperiam.' />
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
            <p className="">{description}</p>
        </div>
    )
}

export default BasicInfo