import { useEffect, useState } from "react"
import { CalendarDays, Clock } from "lucide-react"

const DateTimeCard = () => {
    const [now, setNow] = useState(new Date())

    useEffect(() => {
        const timer = setInterval(() => {
            setNow(new Date())
        }, 1000)

        return () => clearInterval(timer)
    }, [])

    const date = now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    })

    const time = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    })

    return (
        <div className="bg-gradient-to-br from-green-700 via-green-600 to-emerald-600 text-white rounded-md shadow-lg p-8 w-full">
            <div className="flex flex-col items-center text-center gap-4">

                {/* Time (Weather-style main focus) */}
                <div className="flex items-center gap-3">
                    <Clock className="w-8 h-8 opacity-80" />
                    <span className="text-5xl font-bold tracking-wide">
                        {time}
                    </span>
                </div>

                {/* Divider */}
                <div className="w-24 h-[2px] bg-white/40 rounded-full" />

                {/* Date */}
                <div className="flex items-center gap-2 text-white/90">
                    <CalendarDays className="w-5 h-5" />
                    <span className="text-lg font-medium">
                        {date}
                    </span>
                </div>

            </div>
        </div>
    )
}

export default DateTimeCard
