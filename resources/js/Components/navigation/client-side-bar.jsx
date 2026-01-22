import { Link } from "@inertiajs/react";
import {
  Newspaper,
  Building2,
  Briefcase,
  HelpCircle,
  Info,
  Home,
  ArrowBigLeft,
  TreeDeciduous,
  User2,
  NewspaperIcon,
  Calendar,
  Contact,
  InfoIcon,
  HelpCircleIcon
} from "lucide-react";
import logo from '@/images/logo.png'

const ClientSideBar = ({ type = null }) => {
    return (
        <aside className="h-screen sticky top-0 w-[16rem] flex-shrink-0 bg-gradient-to-b from-[#1B4332] via-[#2D6A4F] to-[#40916C] text-gray-300 flex flex-col border-r border-white/5 gap-5">

          {/*
          <div className="">
              <div className="mt-auto px-6 py-4 border-b border-white/5 flex items-center gap-3">
                  <img
                      src={logo}
                      alt="user"
                      className="w-[3rem] h-[3rem]"
                  />
                  <div>
                      <div className="text-sm font-medium text-white">
                          Department of Agriculture - Region IX
                      </div>
                  </div>
              </div>
          </div> */}

          {/* Main Navigation */}
          <nav className="px-4 space-y-1 overflow-hidden overflow-y-auto py-10">
              {NavInfo(type).map((e, i) => 
              <SidebarItem 
                key={i}
                icon={e.icon} 
                label={e.label} 
                route={e.route} 
                active={window.location.pathname.startsWith(e.route)}
              />)}
          </nav>
        </aside>
    );
}

const SidebarItem = ({ icon, label, route, active }) => {

  return (
    <Link href={route}>
        <div
            className={`flex items-center gap-3 px-3 py-5 rounded-lg cursor-pointer transition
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

const NavInfo = (type) => {
  return type == 'service'
  ?
  [
    {
      label: "Internal Services",
      route: "/services/internal",
      icon: <Building2 className="w-5 h-5" />,
    },
    {
      label: "External Services",
      route: "/services/external",
      icon: <Building2 className="w-5 h-5" />,
    },
    {
      label: "FAQ",
      route: "/services/faq",
      icon: <HelpCircle className="w-5 h-5" />,
    },
    {
      label: "Back to Home",
      route: "/home",
      icon: <ArrowBigLeft className="w-5 h-5" />,
    },
  ]
  :
  [
    {
      label: "About Us",
      route: "/overview/basic-info",
      icon: <InfoIcon className="w-5 h-5" />,
    },
    {
      label: "Buildings and Facilities",
      route: "/overview/building",
      icon: <Building2 className="w-5 h-5" />,
    },
    {
      label: "Organizational Chart",
      route: "/overview/organizational-chart",
      icon: <TreeDeciduous className="w-5 h-5" />,
    },
    {
      label: "Employees",
      route: "/overview/employees",
      icon: <User2 className="w-5 h-5" />,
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