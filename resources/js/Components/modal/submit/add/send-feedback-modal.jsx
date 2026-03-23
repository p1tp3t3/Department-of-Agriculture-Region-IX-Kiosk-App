import { useToast } from "@/context-provider/output-toast-context"
import { APICall } from "@/helpers/api-caller"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, X } from "lucide-react"

const SendFeedBackModal = (props) => {
    const { showToast } = useToast()
    const [submit, setSubmit] = useState(false)

    const [data, setData] = useState({
        name: '',
        email: '',
        message: '',
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (submit) return

        const form = new FormData()
        form.append("name", data.name)
        form.append("email", data.email)
        form.append("message", data.message)

        setSubmit(true)

        new APICall({
            link: "/messages/send",
            data: form,
            onSuccess: () => {
                showToast("Your Message Has Been Sent Successfully To The Admin", "success")

                setData({
                    name: '',
                    email: "",
                    feedback: "",
                })

                setSubmit(false)
                props.onClose(false)
            },
            onError: () => {
                showToast("There Was An Error While Submitting Your Message", "error")
                setSubmit(false)
            }
        }).send()
    }

    return (
        <AnimatePresence>
            {props.open &&
            <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 40, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="w-[350px] bg-white rounded-lg shadow-2xl border overflow-hidden z-50 relative top-12"
            >
                <div className="flex items-center justify-between bg-green-600 text-white px-4 py-3">
                    <span className="font-semibold text-sm">
                        Questions and Concerns
                    </span>
                    <button
                        type="button"
                        onClick={() => props.onClose(false)}
                        className="hover:bg-white/20 p-1 rounded"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                    <input
                        type="text"
                        name="name"
                        value={data.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        required
                        className="w-full border rounded-lg px-3 py-1 text-[0.8em] outline-none transition-all focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                    <input
                        type="email"
                        name="email"
                        value={data.email}
                        onChange={handleChange}
                        placeholder="Your email"
                        required
                        className="w-full border rounded-lg px-3 py-1 outline-none text-[0.8em] transition-all focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                    <div className="grid gap-2">
                        <textarea
                            name="message"
                            rows="6"
                            value={data.message}
                            onChange={handleChange}
                            placeholder="Ask your question or your concerns..."
                            className="flex-1 border px-3 py-2 bg-transparent text-[0.8em] outline-none resize-none rounded-lg transition-all focus:ring-2 focus:ring-green-500 focus:border-green-500"
                            required
                        />
                        <div className="justify-self-end">
                            <button
                                type="submit"
                                disabled={submit}
                                className="p-3 rounded-full bg-green-600 text-white hover:bg-green-700 transition disabled:opacity-50"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </form>
            </motion.div>}
        </AnimatePresence>
    )
}

export default SendFeedBackModal