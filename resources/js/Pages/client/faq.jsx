import FAQList from "@/Components/list/client/faq-list"
import OverviewLayout from "@/Layouts/overview-layout"

const FAQ = (props) => {
    return (
        <OverviewLayout>
           <div className="grid gap-6">
                <div>
                    <h1 className="text-2xl font-semibold">Frequently Ask Questions About The Department Of Agriculture</h1>
                </div>
                <div>
                    <FAQList list={props.faq_list} />
                </div>
            </div>
        </OverviewLayout>
    )
}

export default FAQ