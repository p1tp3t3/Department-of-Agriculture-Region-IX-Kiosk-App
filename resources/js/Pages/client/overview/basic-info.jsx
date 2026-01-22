import ImgCarousel from "@/Components/other/img-carousel"
import OverviewLayout from "@/Layouts/overview-layout"

const BasicInfo = (props) => {
    return (
        <OverviewLayout>
            <div>
                <section>
                    <ImgCarousel />
                </section>
            </div>
        </OverviewLayout>
    )
}

const Section = ({ title, content }) => {
    return (
        <section>
            <div>
                <h2 className="text-xl font-semibold mb-4">{title}</h2>
                <p>{content}</p>
            </div>
        </section>
    )
}

export default BasicInfo