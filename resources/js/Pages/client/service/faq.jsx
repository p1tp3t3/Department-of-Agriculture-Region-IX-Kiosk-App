import FAQList from "@/Components/list/client/faq-list"
import ServiceLayout from "@/Layouts/service-layout"

const FAQ = (props) => {
    return (
        <ServiceLayout type='service'>
           <div className="grid gap-6">
                <div>
                    <h1 className="text-2xl font-semibold">Facts and Questions About the Services</h1>
                </div>
                <div>
                    <FAQList list={props.faq_list} />
                </div>
            </div>
        </ServiceLayout>
    )
}

export default FAQ