import { APICall } from "@/helpers/api-caller";
import {
  EyeIcon,
  PlusCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

const EventCalendar = ({
  eventList = {},
  setter,
  openAddEventModal,
  openViewEventModal,
}) => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showOptions, setShowOptions] = useState(false);
  const [optionsStyle, setOptionsStyle] = useState({ top: 0, left: 0 });

  const calendarRef = useRef();

  const popupWidth = 240;
  const popupHeight = 90;

  /* =======================
     MONTH HELPERS
  ======================== */

  const monthInputValue = `${currentMonth.getFullYear()}-${String(
    currentMonth.getMonth() + 1
  ).padStart(2, "0")}`;

  const monthKey = monthInputValue;
  const events = eventList?.[monthKey] || {};

  const formatDateKey = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const isTodayOrFuture = (date) => {
    const todayOnly = new Date();
    todayOnly.setHours(0, 0, 0, 0);

    const selectedOnly = new Date(date);
    selectedOnly.setHours(0, 0, 0, 0);

    return selectedOnly >= todayOnly;
  };

  /* =======================
     MONTH NAVIGATION
  ======================== */

  const handlePrevMonth = () => {
    const m = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);

    setCurrentMonth(m);
    handleEventChange(m);
  };

  const handleNextMonth = () => {
    const m = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);

    setCurrentMonth(m);
    handleEventChange(m);
  };

  const handleMonthChange = (e) => {
    const [year, month] = e.target.value.split("-").map(Number);
    const m = new Date(year, month - 1, 1);

    setCurrentMonth(m);
    handleEventChange(m);
  };

  const handleEventChange = (date) => {
    new APICall({
      link: `/api/event/list/${formatDateKey(date)}`,
      method: "GET",
      setter: (e) => setter(e),
    }).fetch();
  };

  /* =======================
     CALENDAR GENERATION
  ======================== */

  const startOfMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  );
  const endOfMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  );

  const generateCalendar = () => {
    const days = [];
    const startDay = startOfMonth.getDay();

    for (let i = 0; i < startDay; i++) days.push(null);

    for (let d = 1; d <= endOfMonth.getDate(); d++) {
      days.push(
        new Date(currentMonth.getFullYear(), currentMonth.getMonth(), d)
      );
    }
    return days;
  };

  const calendarDays = generateCalendar();

  /* =======================
     POPUP POSITION
  ======================== */

  const openOptions = (date, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const calendarRect = calendarRef.current.getBoundingClientRect();

    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    let top =
      spaceBelow < popupHeight && spaceAbove > popupHeight
        ? rect.top - calendarRect.top - popupHeight - 6
        : rect.bottom - calendarRect.top + 6;

    let left = rect.left - calendarRect.left;
    const spaceRight = window.innerWidth - rect.left;

    if (spaceRight < popupWidth) {
      left = rect.right - calendarRect.left - popupWidth;
    }

    if (left < 8) left = 8;

    setSelectedDate(date);
    setOptionsStyle({ top, left });
    setShowOptions(true);
  };

  const closeOptions = () => {
    setShowOptions(false);
    setSelectedDate(null);
  };

  /* =======================
     OUTSIDE CLICK
  ======================== */

  useEffect(() => {
    const handleOutside = (e) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target)) {
        closeOptions();
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  /* =======================
     RENDER
  ======================== */

  return (
    <div ref={calendarRef} className="relative p-5 bg-white rounded-xl shadow-lg">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-4">
        <h2 className="font-semibold text-lg">
          {currentMonth.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </h2>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevMonth}
            className="p-1.5 rounded hover:bg-gray-100"
          >
            <ChevronLeftIcon className="w-5 h-5" />
          </button>

          <input
            type="month"
            value={monthInputValue}
            onChange={handleMonthChange}
            className="border px-2 py-1 rounded-md text-sm focus:ring-2 focus:ring-green-500"
          />

          <button
            onClick={handleNextMonth}
            className="p-1.5 rounded hover:bg-gray-100"
          >
            <ChevronRightIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* WEEKDAYS */}
      <div className="grid grid-cols-7 text-center text-xs text-gray-500 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* CALENDAR */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, i) => {
          if (!day) return <div key={i} />;

          const dateKey = formatDateKey(day);
          const dayEvents = events[dateKey] || [];
          const isToday = day.toDateString() === today.toDateString();
          const isSelected =
            selectedDate?.toDateString() === day.toDateString();
          const isPast = !isTodayOrFuture(day);

          return (
            <button
              key={i}
              onClick={(e) => openOptions(day, e)}
              className={`
                relative p-2 min-h-[8.5rem] rounded-lg border
                flex flex-col items-start text-left transition
                ${isToday ? "bg-green-100 border-green-400" : "hover:bg-gray-50"}
                ${isSelected ? "ring-2 ring-green-500" : ""}
                ${isPast ? "bg-gray-50 text-gray-500" : ""}
              `}
            >
              <span className="font-semibold text-sm mb-1">
                {day.getDate()}
              </span>

              <div className="w-full space-y-0.5">
                {dayEvents.slice(0, 5).map((evt, idx) => (
                  <span
                    key={idx}
                    className="block text-xs bg-green-100 text-green-800 rounded px-1 truncate"
                  >
                    {evt}
                  </span>
                ))}

                {dayEvents.length > 5 && (
                  <span className="text-xs text-gray-500">
                    +{dayEvents.length - 5} more
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* OPTIONS MODAL */}
      {showOptions && selectedDate && (
        <div
          className="absolute z-50 w-60 bg-white border rounded-xl shadow-lg"
          style={optionsStyle}
        >
          {isTodayOrFuture(selectedDate) && (
            <button
              onClick={() => {
                closeOptions();
                openAddEventModal(selectedDate);
              }}
              className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 w-full"
            >
              <PlusCircleIcon className="w-5 h-5 text-green-500" />
              Add Event
            </button>
          )}

          <button
            onClick={() => {
              closeOptions();
              openViewEventModal(selectedDate);
            }}
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 w-full"
          >
            <EyeIcon className="w-5 h-5 text-blue-500" />
            View Events
          </button>
        </div>
      )}
    </div>
  );
};

export default EventCalendar;