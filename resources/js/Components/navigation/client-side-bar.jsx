import { Link } from "@inertiajs/react";
import {
  Newspaper,
  Building2,
  Briefcase,
  HelpCircle,
  Info
} from "lucide-react";
import logo from '@/images/logo.png'

const ClientSideBar = () => {

    return (
        <aside className="h-screen sticky top-0 w-[16rem] flex-shrink-0 bg-gradient-to-b from-[#1B4332] via-[#2D6A4F] to-[#40916C] text-gray-300 flex flex-col border-r border-white/5 gap-5">

        <div className="">
            <div className="mt-auto px-6 py-4 border-b border-white/5 flex items-center gap-3">
                <img
                    src={logo}
                    alt="user"
                    className="w-[3rem] h-[3rem]"
                />
                <div>
                    <div className="text-sm font-medium text-white">
                        Department of Agriculture
                    </div>
                </div>
            </div>
        </div>

        {/* Main Navigation */}
        <nav className="px-4 space-y-1">
            {NavInfo().map((e, i) => 
            <SidebarItem icon={e.icon} label={e.label} route={e.route} active={e.route.includes(window.location.pathname)} />)}
        </nav>      
        </aside>
    );
}

const SidebarItem = ({ icon, label, route, active }) => {

  return (
    <Link to={route}>
        <div
            className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition
                ${
                active
                    ? "bg-white/10 text-white"
                    : "hover:bg-white/5 hover:text-white"
                }
            `}
            >
            <span className="w-5 h-5">{icon}</span>
            <span className="text-sm font-medium">{label}</span>
        </div>
    </Link>
  );
};

const NavInfo = () => {
  return [
    {
      label: "News and Anncouncements",
      route: "/news-and-announcements",
      icon: <Newspaper className="w-5 h-5" />,
    },
    {
      label: "Departments",
      route: "/departments",
      icon: <Building2 className="w-5 h-5" />,
    },
    {
      label: "Services",
      route: "/services",
      icon: <Briefcase className="w-5 h-5" />,
    },
    {
      label: "FAQ",
      route: "/faq",
      icon: <HelpCircle className="w-5 h-5" />,
    },
    {
      label: "About",
      route: "/about",
      icon: <Info className="w-5 h-5" />,
    },
  ];
};

export default ClientSideBar