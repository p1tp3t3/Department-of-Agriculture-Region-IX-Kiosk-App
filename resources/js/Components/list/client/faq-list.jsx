import QRCode from "@/Components/other/qr-code";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

/* ---------------- GROUP BY CATEGORY ---------------- */
const groupByCategory = (list) => {
  return list.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || []
    acc[item.category].push(item)
    return acc
  }, {})
}

const FAQList = ({ list }) => {
  const grouped = groupByCategory(list)

  return (
    <div className="space-y-8">
      {Object.entries(grouped).map(([category, items]) => (
        <section key={category} className="space-y-4">
          {/* Category Header */}
          <h2 className="text-xl font-bold text-green-700 border-b pb-2">
            {category}
          </h2>

          {/* Questions */}
          <div className="space-y-3">
            {items.map((item, i) => (
              <Row key={i} data={item} i={i + 1} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}


const Row = ({ data, i }) => {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
      {/* Question Row */}
      <div
        onClick={() => setOpen(!open)}
        className="
          px-5 py-4
          cursor-pointer
          hover:bg-gray-50
          transition
        "
      >
        <div className="flex gap-3">
          <ChevronDown
            className={`w-5 h-5 transition-transform ${
              open ? "rotate-180 text-green-600" : "text-gray-400"
            }`}
          />

          <div>
            <span className="font-medium text-gray-800">
              {i}. {data.question}
            </span>
            <div className="text-xs text-gray-500 mt-1">
              Since {data.created_at}
            </div>
          </div>
        </div>
      </div>

      {/* Answer */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 py-4 space-y-4 border-t bg-gray-50">
              <p className="text-sm text-gray-700 leading-relaxed">
                {data.answer}
              </p>

              {/* QR Codes */}
              {data.url?.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                  {data.url.map((u, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col items-center p-3 rounded-lg border bg-white"
                    >
                      <QRCode data={u.url} />
                      <span className="mt-2 text-xs text-gray-600 text-center">
                        {u.name}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}


export default FAQList