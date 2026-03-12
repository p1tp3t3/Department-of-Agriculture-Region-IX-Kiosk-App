import QuantityCard from "@/Components/card/quantity-card";
import AuthLayout from "@/Layouts/auth-layout";
import {
  Building2,
  Users,
  Newspaper,
  Calendar,
  CircleQuestionMark,
  Box,
  UserSquareIcon,
  Contact,
  Megaphone
} from "lucide-react";

const DashBoard = (props) => {
  const QuantityCardList = [
    {
      icon: <Building2 className="w-5 h-5" />,
      label: "Total Buildings",
      count: props.buildings,
      route: "/building",
    },
    {
      icon: <Users className="w-5 h-5" />,
      label: "Total Employees",
      count: props.employees,
      route: "/employee",
    },
    {
      icon: <UserSquareIcon className="w-5 h-5" />,
      label: "Total Organizational Charts",
      count: props.org_charts,
      route: "organizational-chart",
    },
    {
      icon: <Box className="w-5 h-5" />,
      label: "Total Services",
      count: props.services,
      route: "/service",
    },
    {
      icon: <Newspaper className="w-5 h-5" />,
      label: "Total News",
      count: props.news,
      route: "/news-and-announcements?page=news",
    },
    {
      icon: <Megaphone className="w-5 h-5" />,
      label: "Total Announcements",
      count: props.announcements,
      route: "/news-and-announcements?page=announcement",
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      label: "Total Events",
      count: props.events,
      route: "/events",
    },
    {
      icon: <CircleQuestionMark className="w-5 h-5" />,
      label: "Total FAQs",
      count: props.faqs,
      route: "/faqs",
    },
  ];


  return (
    <AuthLayout>
      <div className="grid gap-6">
        <div>
          <h1 className="text-[1.5em] font-semibold">Overview</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
          {QuantityCardList.map((item, index) => (
            <div key={index}>
                <QuantityCard
                    icon={item.icon}
                    label={item.label}
                    count={item.count}
                    route={item.route}
                />
            </div>
          ))}
        </div>
      </div>
    </AuthLayout>
  );
};



export default DashBoard;
