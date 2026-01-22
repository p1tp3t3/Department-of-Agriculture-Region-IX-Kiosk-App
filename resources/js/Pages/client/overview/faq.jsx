import FAQList from "@/Components/list/client/faq-list"
import OverviewLayout from "@/Layouts/overview-layout"

const FAQ = (props) => {
    return (
        <OverviewLayout>
           <div className="grid gap-6">
                <div>
                    <h1 className="text-2xl font-semibold">Facts and Questions About the Organization</h1>
                </div>
                <div>
                    <FAQList />
                </div>
            </div>
        </OverviewLayout>
    )
}

export default FAQ