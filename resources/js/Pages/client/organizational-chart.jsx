import OverviewLayout from "@/Layouts/overview-layout"
import { Expand } from "lucide-react";

const OrganizationalChart = (props) => {
    return (
        <OverviewLayout>
            <div>
                <div className="grid gap-4">
                    {props.org_chart_list.map((e, i) => 
                    <OrgChartSection
                        title={e.name}
                        imageUrl={`/images/org-chart/${e.picture}`}
                    />
                    )}
                </div>
            </div>
        </OverviewLayout>
    )
}

const OrgChartSection = ({ title, imageUrl }) => {
    return (
        <section
            className="
                bg-white
                border border-slate-200
                shadow-sm
                overflow-hidden
                transition
            "
        >
            {/* Header */}
            <header
                className="
                    relative
                    bg-gradient-to-r from-[#1B4332] to-[#2D6A4F]
                    px-6 py-4
                    text-center
                "
            >
                <h3 className="text-white text-lg md:text-xl font-semibold tracking-wide">
                    {title}
                </h3>
                <p className="text-white/70 text-xs mt-1 uppercase tracking-wider">
                    Organizational Structure
                </p>
            </header>

            {/* Image Container */}
            <div className="relative bg-slate-50 p-3">
                <img
                    src={imageUrl}
                    alt={title}
                    className="
                        w-full
                        h-auto
                        border border-slate-200
                        bg-white
                    "
                />
            </div>
        </section>
    );
};

export default OrganizationalChart