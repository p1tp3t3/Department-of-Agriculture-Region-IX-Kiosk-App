import { Pencil, Trash2, Eye, Calendar } from "lucide-react";

const NewsList = ({ list = sampleNews }) => {
  return (
    <div className="grid gap-4">
      {list.length ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((news, idx) => (
            <Card key={idx} data={news} />
          ))}
        </div>
      ) : (
        <div className="text-sm text-gray-500 text-center py-6">
          No news available
        </div>
      )}
    </div>
  );
};

const Card = ({ data }) => {
  const statusStyles = {
    published: "bg-green-100 text-green-700",
    draft: "bg-yellow-100 text-yellow-700",
    archived: "bg-gray-100 text-gray-600",
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition group">
      {/* Header */}
      <div className="flex justify-between items-start gap-4">
        <div className="space-y-1">
          <h3 className="font-semibold text-gray-800 group-hover:text-green-700 transition">
            {data.title}
          </h3>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar className="w-4 h-4" />
            <span>{data.date}</span>
          </div>
        </div>

        <span
          className={`px-2.5 py-1 text-xs font-medium rounded-full capitalize ${statusStyles[data.status]}`}
        >
          {data.status}
        </span>
      </div>

      {/* Description */}
      {data.description && (
        <p className="text-sm text-gray-600 mt-2 line-clamp-3">{data.description}</p>
      )}

      {/* Footer Actions */}
      <div className="flex justify-end gap-2 mt-4 opacity-0 group-hover:opacity-100 transition">
        <ActionBtn icon={<Eye />} />
        <ActionBtn icon={<Pencil />} />
        <ActionBtn icon={<Trash2 />} danger />
      </div>
    </div>
  );
};

const ActionBtn = ({ icon, danger = false }) => {
  return (
    <button
      className={`p-2 rounded-lg border transition ${
        danger
          ? "border-red-200 text-red-600 hover:bg-red-50"
          : "border-gray-200 text-gray-600 hover:bg-gray-100"
      }`}
    >
      {icon}
    </button>
  );
};

// Sample data
const sampleNews = [
  {
    title: "Government Policy Update",
    date: "2026-01-05",
    status: "published",
    description: "The government released a new policy regarding agriculture subsidies."
  },
  {
    title: "New Health Program",
    date: "2026-01-08",
    status: "draft",
    description: "A new health awareness program will be launched next month."
  },
  {
    title: "Infrastructure Project Launch",
    date: "2026-01-10",
    status: "published",
    description: "The city council has approved a new infrastructure project in the downtown area."
  },
  {
    title: "Education Policy Changes",
    date: "2026-01-12",
    status: "archived",
    description: "Updates on curriculum and school standards have been archived for review."
  },
  {
    title: "Water Supply Upgrade",
    date: "2026-01-15",
    status: "published",
    description: "Major improvements in city water supply pipelines have started."
  },
  {
    title: "Cybersecurity Awareness",
    date: "2026-01-18",
    status: "draft",
    description: "IT department is organizing a cybersecurity workshop for employees."
  },
  {
    title: "Public Transport Expansion",
    date: "2026-01-20",
    status: "published",
    description: "New bus routes and schedules will be implemented across the city."
  },
  {
    title: "Environmental Policy Review",
    date: "2026-01-22",
    status: "draft",
    description: "Government is reviewing new environmental protection guidelines."
  }
]


export default NewsList