import { Link } from "@inertiajs/react";
import {
  LayoutDashboard,
  Users,
  Building2,
  Newspaper,
  Calendar,
  HelpCircle,
  Settings,
  LogOut,
  Box,
  Contact,
  SquareUserRoundIcon
} from "lucide-react";
import logo from '@/images/logo.png'


const AdminSideBar = () => {
    return (
        <aside className="h-screen sticky top-0 w-[16rem] flex-shrink-0 bg-gradient-to-b from-[#1B4332] via-[#2D6A4F] to-[#40916C] text-gray-300 flex flex-col border-r border-white/5 gap-5">
            <div className="">
                <div className="mt-auto px-6 py-4 border-b bg-black/20 border-white/20 flex items-center gap-3">
                    <img
                        src={logo}
                        alt="user"
                        className="w-[2.7rem] h-[2.7rem]"
                    />
                    <div>
                        <div className="text-sm font-medium text-white">
                            Department of Agriculture - Region IX
                        </div>
                    </div>
                </div>
                <div className="mt-auto px-6 py-2 border-b bg-black/20 border-white/5 flex items-center gap-3">
                    <div className="w-full">
                        <div className="text-sm font-medium text-center w-full text-white">
                            Kiosk Admin Panel
                        </div>
                    </div>
                </div>
            </div>
            <nav className="px-4 space-y-1">
                {NavInfo().map((e, i) => 
                <>
                <SidebarItem 
                  key={i}
                  icon={e.icon} 
                  label={e.label} 
                  route={e.route} 
                  active={window.location.pathname.startsWith(e.route)} 
                />
                </>)}
            </nav>      
        </aside>
    )
}

const SidebarItem = ({ icon, label, route, active }) => {

  return (
    <Link href={route}>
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
      label: "Dashboard",
      route: "/dashboard",
      icon: <LayoutDashboard className="w-5 h-5" />,
    },
    {
      label: "Building",
      route: "/building",
      icon: <Building2 className="w-5 h-5" />,
    },
    {
      label: "Employees",
      route: "/employee",
      icon: <Users className="w-5 h-5" />,
    },
    {
      label: "Organizational Chart",
      route: "/organizational-chart",
      icon: <SquareUserRoundIcon className="w-5 h-5" />,
    },
    {
      label: "Services",
      route: "/service",
      icon: <Box className="w-5 h-5" />,
    },
    {
      label: "News & Announcements",
      route: "/news-and-announcements",
      icon: <Newspaper className="w-5 h-5" />,
    },
    {
      label: "Events",
      route: "/events",
      icon: <Calendar className="w-5 h-5" />,
    },
    {
      label: "FAQs",
      route: "/faqs",
      icon: <HelpCircle className="w-5 h-5" />,
    },
    {
      label: "Contacts",
      route: "/contacts",
      icon: <Contact className="w-5 h-5" />,
    },
    {
      label: "Settings",
      route: "/settings",
      icon: <Settings className="w-5 h-5" />,
    },
    {
      label: "Logout",
      route: "/logout",
      icon: <LogOut className="w-5 h-5" />,
    },
  ];
};
export default AdminSideBar