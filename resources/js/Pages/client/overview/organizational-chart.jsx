import OverviewLayout from "@/Layouts/overview-layout"
import { Expand } from "lucide-react";

const OrganizationalChart = (props) => {
    return (
        <OverviewLayout>
            <div>
                <div className="grid gap-4">
                    <OrgChartSection
                        title="Functional Organizational Chart"
                        imageUrl="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                    />
                    <OrgChartSection
                        title="Member Organizational Chart"
                        imageUrl="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                    />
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