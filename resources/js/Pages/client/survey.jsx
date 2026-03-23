import OverviewLayout from "@/Layouts/overview-layout"

const Survey = (props) => {

    return (
        <OverviewLayout>
            <div>
                <iframe 
                    src={props.link}
                    width="100%" height="800">
                    Loading…
                </iframe>
            </div>
        </OverviewLayout>
    )
}

export default Survey