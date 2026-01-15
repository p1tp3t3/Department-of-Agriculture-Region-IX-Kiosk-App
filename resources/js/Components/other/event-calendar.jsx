import { useState } from "react";

const EventCalendar = ({ onDateClick }) => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today);

  // Handle month change
  const handleMonthChange = (e) => {
    const [year, month] = e.target.value.split("-").map(Number);
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const startOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
  const endOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);

  // Generate calendar grid
  const generateCalendar = () => {
    const days = [];
    const startDay = startOfMonth.getDay();
    const totalDays = endOfMonth.getDate();

    for (let i = 0; i < startDay; i++) days.push(null);

    for (let i = 1; i <= totalDays; i++) {
      days.push(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i));
    }

    return days;
  };

  const calendarDays = generateCalendar();

  // Format month/year
  const monthYear = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bg-white border rounded-xl shadow p-5 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-3">
        <h2 className="text-lg font-semibold">{monthYear}</h2>

        {/* Month Picker */}
        <input
          type="month"
          value={`${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, "0")}`}
          onChange={handleMonthChange}
          className="border px-2 py-1 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Weekday Labels */}
      <div className="grid grid-cols-7 text-center text-xs font-medium text-gray-500 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="py-1">{day}</div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, idx) => {
          if (!day) return <div key={idx} className="py-4"></div>;

          const isToday =
            day.toDateString() === today.toDateString();

          return (
            <button
              key={idx}
              onClick={() => onDateClick?.(day)}
              className={`
                p-2 border rounded-lg min-h-[70px]
                flex items-center justify-center
                text-center font-medium
                transition
                ${isToday ? "bg-green-100 border-green-400" : "hover:bg-gray-50"}
              `}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// Example usage
export default EventCalendar
