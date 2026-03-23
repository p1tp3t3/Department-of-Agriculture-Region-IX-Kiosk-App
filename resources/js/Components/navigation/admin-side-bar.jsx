import { Link } from "@inertiajs/react"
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
  SquareUserRoundIcon,
  X,
  ChevronLeft,
  MessageCircle,
  ListCheck
} from "lucide-react"

import logo from '@/images/logo.png'

const AdminSideBar = ({ open, onClose }) => {

  return (
    <>
      {/* OVERLAY (mobile only) */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      <aside
        className={`
        fixed lg:sticky top-0 left-0 z-50
        h-screen w-[16rem]
        bg-gradient-to-b from-[#1B4332] via-[#2D6A4F] to-[#40916C]
        text-gray-300 flex flex-col
        border-r border-white/5
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
        `}
      >

        {/* MOBILE CLOSE */}
        <div className="lg:hidden flex justify-end p-3 absolute right-0">
          <button onClick={onClose} className="bg-green-800/40 w-[1.8rem] h-[1.8rem] rounded-full grid place-items-center">
            <ChevronLeft className="text-white w-5 h-5" />
          </button>
        </div>

        {/* HEADER */}
        <div>

          <div className="px-6 py-4 border-b bg-black/20 border-white/20 flex items-center gap-3">
            <img
              src={logo}
              className="w-[2.7rem] h-[2.7rem]"
            />

            <div className="text-sm font-medium text-white">
              Department of Agriculture - Region IX
            </div>
          </div>

          <div className="px-6 py-2 border-b bg-black/20 border-white/5 text-center text-white text-sm">
            Kiosk Admin Panel
          </div>

        </div>

        {/* NAV */}
        <nav className="px-4 space-y-1 mt-4">

          {NavInfo().map((e, i) => (
            <SidebarItem
              key={i}
              icon={e.icon}
              label={e.label}
              route={e.route}
              active={window.location.pathname.startsWith(e.route)}
            />
          ))}

        </nav>

      </aside>
    </>
  )
}

const SidebarItem = ({ icon, label, route, active }) => {
  return (
    <Link href={route}>
      <div
        className={`
        flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition
        ${active ? "bg-white/10 text-white" : "hover:bg-white/5 hover:text-white"}
        `}
      >
        <span className="w-5 h-5">{icon}</span>
        <span className="text-sm font-medium">{label}</span>
      </div>
    </Link>
  )
}

const NavInfo = () => {
  return [
    { label: "Dashboard", route: "/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: "Building", route: "/building", icon: <Building2 className="w-5 h-5" /> },
    { label: "Employees", route: "/employee", icon: <Users className="w-5 h-5" /> },
    { label: "Organizational Chart", route: "/organizational-chart", icon: <SquareUserRoundIcon className="w-5 h-5" /> },
    { label: "Services", route: "/service", icon: <Box className="w-5 h-5" /> },
    { label: "News & Announcements", route: "/news-and-announcements", icon: <Newspaper className="w-5 h-5" /> },
    { label: "Events", route: "/events", icon: <Calendar className="w-5 h-5" /> },
    { label: "FAQs", route: "/faqs", icon: <HelpCircle className="w-5 h-5" /> },
    { label: "Messages", route: "/messages", icon: <MessageCircle className="w-5 h-5" /> },
    { label: "Settings", route: "/settings", icon: <Settings className="w-5 h-5" /> },
    { label: "Logout", route: "/logout", icon: <LogOut className="w-5 h-5" /> },
  ]
}

export default AdminSideBar