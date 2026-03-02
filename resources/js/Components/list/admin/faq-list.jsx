import { useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Pencil, Trash2 } from "lucide-react";
import QRCode from "../../other/qr-code";
import { APICall } from "@/helpers/api-caller";
import { useConfirm } from "@/context-provider/confirmation-context";
import { useToast } from "@/context-provider/output-toast-context";
import ListContext from "@/context-provider/list-context";

const FAQList = ({ list = [] }) => {
  return (
    <div className="space-y-3">
      {list.map((item, index) => (
        <Row key={index} data={item} i={index + 1} />
      ))}
    </div>
  );
};

const Row = ({ data, i }) => {
  const [open, setOpen] = useState(false);

  const { showConfirm } = useConfirm()
  const { showToast } = useToast()
  const { setter } = useContext(ListContext)


  const handleDelete = () => {
    showConfirm({
      title: 'Delete Question',
      message: `The Selected Question Will Be Deleted. Are You Sure You Want To Delete It?`,
      onProceed: ({done, setLoading}) => {
        setLoading(true)
        new APICall({
          link: '/faqs/delete',
          method: 'POST',
          data: { id: data.id },
          setter: (e) => setter(e.list),
          onSuccess: () => {
            showToast(`Selected Question Has Been Deleted Successfully`, 'success')
            setLoading(false)
            done()
          },
          onError: () => {
            showToast('There Was An Error While Deleting Selected Question', 'error')
            setLoading(false)
            done()
          },
        }).fetch()
      }
    })
  }

  return (
    <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
      {/* Question Row */}
      <div
        onClick={() => setOpen(!open)}
        className="
          flex items-center justify-between
          px-5 py-3
          cursor-pointer
          hover:bg-gray-50
          transition
        "
      >
        <div>
          <div className="flex items-center gap-3">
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

        {/* Actions */}
        <div
          className="flex items-center gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <button className="p-1.5 rounded-md hover:bg-blue-50 text-blue-600">
            <Pencil className="w-4 h-4" />
          </button>
          <button onClick={handleDelete} className="p-1.5 rounded-md hover:bg-red-50 text-red-600">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Answer + QR Codes */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 py-4 space-y-4">
              {/* Answer */}
              <p className="text-sm text-gray-600 leading-relaxed">
                {data.answer}
              </p>

              {/* QR Codes (Optional) */}
              {data.url?.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                  {data.url.map((u, idx) => (
                    <div
                      key={idx}
                      className="
                        flex flex-col items-center
                        p-3 rounded-lg
                        border border-gray-200
                        bg-gray-50
                      "
                    >
                      <QRCode data={u.url} />
                      <span className="mt-2 text-xs text-gray-600 text-center text-[1.1em]">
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
  );
};

const faqs = [
  {
    question: "How do I create an account?",
    answer:
      "Click the register button on the homepage and fill in the required information to create your account.",
    qrcodes: [
      {
        label: "Scan to register",
        image: "https://hexdocs.pm/qr_code/2.2.1/docs/qrcode.svg",
      },
    ],
  },
  {
    question: "How can I access services online?",
    answer:
      "You can access available services through the Services page once you are logged in.",
    qrcodes: [
      {
        label: "Scan to view services",
        image: "https://hexdocs.pm/qr_code/2.2.1/docs/qrcode.svg",
      },
      {
        label: "Mobile services access",
        image: "https://hexdocs.pm/qr_code/2.2.1/docs/qrcode.svg",
      },
    ],
  },
  {
    question: "Where can I find department information?",
    answer:
      "All department details are listed under the Departments section, including contact information and services offered.",
    qrcodes: [
      {
        label: "Scan for departments",
        image: "https://hexdocs.pm/qr_code/2.2.1/docs/qrcode.svg",
      },
    ],
  },
  {
    question: "Can I update my profile information?",
    answer:
      "Yes. Navigate to your profile page and update your personal information anytime.",
    // No QR codes (optional)
  },
  {
    question: "How do I stay updated with announcements?",
    answer:
      "Latest news and announcements are posted regularly on the News & Announcements page.",
    qrcodes: [
      {
        label: "Scan for announcements",
        image: "https://hexdocs.pm/qr_code/2.2.1/docs/qrcode.svg",
      },
      {
        label: "Subscribe via mobile",
        image: "https://hexdocs.pm/qr_code/2.2.1/docs/qrcode.svg",
      },
      {
        label: "Emergency updates",
        image: "https://hexdocs.pm/qr_code/2.2.1/docs/qrcode.svg",
      },
    ],
  },
];


export default FAQList;
