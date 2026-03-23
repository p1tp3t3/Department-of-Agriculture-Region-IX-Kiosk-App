import { Link } from "@inertiajs/react";
import {
  Building2,
  ArrowBigLeft,
  TreeDeciduous,
  User2,
  NewspaperIcon,
  Calendar,
  Contact,
  InfoIcon,
  HelpCircleIcon,
  Grid,
  Box,
  X,
  ListCheck
} from "lucide-react";
import './style.css'

const ClientSideBar = ({ type = null, open = false, onClose = () => {} }) => {
    return (
        <>
            {/* Overlay */}
            {open && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                />
            )}

            <aside
                className={`
                    fixed lg:sticky top-0 left-0 z-50
                    h-screen w-[16rem] flex-shrink-0
                    bg-gradient-to-b from-[#1B4332] via-[#2D6A4F] to-[#40916C]
                    text-gray-300 flex flex-col border-r border-white/5 gap-5
                    transform transition-transform duration-300
                    ${open ? "translate-x-0" : "-translate-x-full"}
                    lg:translate-x-0
                `}
            >
                {/* Mobile close */}
                <div className="lg:hidden flex justify-end p-3 absolute right-0">
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-2 rounded-md hover:bg-white/10 text-white"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div>
                    <div className="mt-auto py-6 border-b border-white/5 flex items-center gap-3">
                        <div className="text-[1.3em] sm:text-[1.5em] font-medium w-full text-white text-center px-4">
                            <b>Kiosk App</b>
                        </div>
                    </div>
                </div>

                {/* Main Navigation */}
                <nav className="px-4 space-y-1 overflow-hidden overflow-y-auto pb-10">
                    {NavInfo().map((e, i) => (
                        <SidebarItem
                            key={i}
                            icon={e.icon}
                            label={e.label}
                            route={e.route}
                            active={window.location.pathname.startsWith(e.route)}
                            onClick={onClose}
                        />
                    ))}
                </nav>
            </aside>
        </>
    );
}

const SidebarItem = ({ icon, label, route, active, onClick }) => {
    return (
        <Link href={route} onClick={onClick}>
            <div
                className={`flex items-center gap-3 px-3 py-4 rounded-lg cursor-pointer transition
                    ${
                        active
                            ? "bg-white/10 text-white"
                            : "hover:bg-white/5 hover:text-white"
                    }
                `}
            >
                <span className="w-5 h-5 flex-shrink-0">{icon}</span>
                <span className="text-sm font-medium">{label}</span>
            </div>
        </Link>
    );
};

const NavInfo = () => {
    return [
        {
            label: "Dashboard",
            route: "/overview/dashboard",
            icon: <Grid className="w-5 h-5" />,
        },
        {
            label: "Buildings and Facilities",
            route: "/overview/building",
            icon: <Building2 className="w-5 h-5" />,
        },
        {
            label: "Services",
            route: "/overview/service",
            icon: <Box className="w-5 h-5" />,
        },
        {
            label: "Employees",
            route: "/overview/employees",
            icon: <User2 className="w-5 h-5" />,
        },
        {
            label: "Organizational Chart",
            route: "/overview/organizational-chart",
            icon: <TreeDeciduous className="w-5 h-5" />,
        },
        {
            label: "News and Announcements",
            route: "/overview/news-and-announcements",
            icon: <NewspaperIcon className="w-5 h-5" />,
        },
        {
            label: "Events",
            route: "/overview/event",
            icon: <Calendar className="w-5 h-5" />,
        },
        {
            label: "FAQs",
            route: "/overview/faq",
            icon: <HelpCircleIcon className="w-5 h-5" />,
        },
        {
            label: "About Us",
            route: "/overview/basic-info",
            icon: <InfoIcon className="w-5 h-5" />,
        },
        {
            label: "Client Satisfaction",
            route: "/overview/survey",
            icon: <ListCheck className="w-5 h-5" />,
        },
        {
            label: "Contacts",
            route: "/overview/contact",
            icon: <Contact className="w-5 h-5" />,
        },
        {
            label: "Back to Home",
            route: "/home",
            icon: <ArrowBigLeft className="w-5 h-5" />,
        },
    ];
};

export default ClientSideBar