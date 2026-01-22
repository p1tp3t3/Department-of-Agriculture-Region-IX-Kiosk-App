import { Calendar, MapPin, Eye, Pencil, Trash2 } from "lucide-react";

const EventList = ({ list = events }) => {
  return (
    <div className="space-y-4">
      {list.length ? (
        list.map((item, i) => (
          <Card key={i} data={item} />
        ))
      ) : (
        <div className="text-sm text-gray-500 text-center py-8">
          No scheduled government events
        </div>
      )}
    </div>
  );
};

const Card = ({ data }) => {
  const statusStyles = {
    scheduled: "bg-blue-50 text-blue-700 border-blue-200",
    ongoing: "bg-green-50 text-green-700 border-green-200",
    completed: "bg-gray-50 text-gray-600 border-gray-200",
  };

  return (
    <div
      className="
        bg-white
        border border-gray-200
        rounded-lg
        px-5 py-4
        hover:shadow-sm
        transition
      "
    >
      {/* Header */}
      <div className="flex justify-between items-start gap-4">
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-gray-900">
            {data.title}
          </h3>
        </div>

        <span
          className={`
            text-xs font-medium
            px-3 py-1
            rounded-full
            border
            capitalize
            ${statusStyles[data.status]}
          `}
        >
          {data.status}
        </span>
      </div>

      {/* Meta */}
      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span>{data.date}</span>
        </div>
      </div>

      {/* Description */}
      {data.description && (
        <p className="text-sm text-gray-700 mt-4 leading-relaxed">
          {data.description}
        </p>
      )}

      {/* Admin Actions */}
      <div className="flex justify-end gap-2 mt-5">
        <ActionBtn icon={<Pencil />} label="Edit" />
        <ActionBtn icon={<Trash2 />} danger label="Remove" />
      </div>
    </div>
  );
};

const ActionBtn = ({ icon, danger = false, label }) => {
  return (
    <button
      className={`
        inline-flex items-center gap-1.5
        px-3 py-1.5
        text-xs font-medium
        rounded-md
        border
        transition
        ${
          danger
            ? "border-red-200 text-red-600 hover:bg-red-50"
            : "border-gray-200 text-gray-600 hover:bg-gray-100"
        }
      `}
    >
      {icon}
      {label}
    </button>
  );
};

const events = [
  {
    title: "National Infrastructure Inspection",
    department: "Ministry of Public Works",
    date: "January 20, 2026",
    location: "Capital District",
    status: "scheduled",
    description:
      "A nationwide inspection of major infrastructure projects to assess safety, progress, and compliance with government standards.",
  },
  {
    title: "Public Health Awareness Campaign",
    department: "Department of Health",
    date: "January 18, 2026",
    location: "Regional Health Centers",
    status: "ongoing",
    description:
      "An official campaign focused on improving public awareness regarding preventive healthcare and vaccination programs.",
  },
  {
    title: "Education Policy Review",
    department: "Department of Education",
    date: "January 22, 2026",
    location: "State Education Offices",
    status: "scheduled",
    description:
      "A meeting to review new education policies and school safety regulations across the country.",
  },
  {
    title: "Agricultural Subsidy Distribution",
    department: "Ministry of Agriculture",
    date: "January 15, 2026",
    location: "Agricultural Hubs",
    status: "completed",
    description:
      "Distribution of government subsidies to registered farmers under the national farming support program.",
  },
  {
    title: "National Disaster Drill",
    department: "Department of Emergency Management",
    date: "January 25, 2026",
    location: "All Major Cities",
    status: "scheduled",
    description:
      "A coordinated drill simulating emergency response to natural disasters nationwide.",
  },
  {
    title: "City Cleanliness Initiative",
    department: "Municipal Services",
    date: "January 10, 2026",
    location: "Metropolitan Areas",
    status: "completed",
    description:
      "Implementation of a government-led city cleanliness and sanitation initiative.",
  },
  {
    title: "Cybersecurity Awareness Week",
    department: "Ministry of Technology",
    date: "January 28, 2026",
    location: "Government Offices & Schools",
    status: "scheduled",
    description:
      "Educational events and workshops to improve cybersecurity awareness among employees and students.",
  },
  {
    title: "National Voter Registration Drive",
    department: "Election Commission",
    date: "January 19, 2026",
    location: "Community Centers",
    status: "ongoing",
    description:
      "A campaign to encourage citizens to register for upcoming national and local elections.",
  },
];


export default EventList;
