import QuantityCard from "@/Components/card/quantity-card";
import AuthLayout from "@/Layouts/auth-layout";
import {
  Building2,
  Users,
  Newspaper,
  Calendar,
  CircleQuestionMark
} from "lucide-react";

const DashBoard = () => {
  return (
    <AuthLayout>
      <div className="grid gap-6">
        <div>
          <h1 className="text-[2em] font-semibold">Overview</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-2">
          {QuantityCardList.map((item, index) => (
            <div>
                <QuantityCard
                    key={index}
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

const QuantityCardList = [
  {
    icon: <Users className="w-5 h-5" />,
    label: "Total Employees",
    count: 128,
    route: "/employee",
  },
  {
    icon: <Building2 className="w-5 h-5" />,
    label: "Total Departments",
    count: 12,
    route: "/department",
  },
  {
    icon: <Newspaper className="w-5 h-5" />,
    label: "Total News & Announcements",
    count: 24,
    route: "/news-and-announcements",
  },
  {
    icon: <Calendar className="w-5 h-5" />,
    label: "Total Events",
    count: 8,
    route: "/events",
  },
  {
    icon: <CircleQuestionMark className="w-5 h-5" />,
    label: "Total FAQs",
    count: 8,
    route: "/faqs",
  },
];

export default DashBoard;
