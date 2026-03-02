import { createContext, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const ConfirmContext = createContext();

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.25, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: 40,
    scale: 0.95,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

const ConfirmProvider = ({ children }) => {
  const [confirm, setConfirm] = useState(null);
  const [loading, setLoading] = useState(false);

  const showConfirm = ({ title, message, onProceed, onCancel }) => {
    setConfirm({ title, message, onProceed, onCancel });
  };

  const closeConfirm = () => {
    setLoading(false);
    setConfirm(null);
  };

  const proceed = async () => {
    if (!confirm?.onProceed) return;

    try {
      setLoading(true);
      await confirm.onProceed({ done: closeConfirm, setLoading });
    } catch (e) {
      setLoading(false);
    }
  };

  const cancel = () => {
    if (loading) return;
    confirm?.onCancel?.();
    closeConfirm();
  };

  return (
    <ConfirmContext.Provider value={{ showConfirm }}>
      {children}

      <AnimatePresence>
        {confirm && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={backdropVariants}
          >
            {/* Overlay */}
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={cancel}
              variants={backdropVariants}
            />

            {/* Modal */}
            <motion.div
              className="relative bg-white text-black w-full max-w-md rounded-2xl shadow-2xl p-6 z-10 overflow-hidden"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={modalVariants}
            >
              {/* Icon + Title */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-yellow-500/20">
                  <svg
                    className="w-6 h-6 text-yellow-400"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v3m0 4h.01M12 2a10 10 0 100 20 10 10 0 000-20z"
                    />
                  </svg>
                </div>
                <h2 className="text-xl font-semibold">
                  {confirm.title || "Warning"}
                </h2>
              </div>

              {/* Message */}
              <p className="text-black mb-6 leading-relaxed">
                {confirm.message}
              </p>

              {/* Actions */}
              <div className="flex justify-end gap-3 text-white">
                <button
                  onClick={cancel}
                  disabled={loading}
                  className="px-5 py-2 rounded-lg bg-red-700 hover:bg-red-600 transition text-sm font-medium disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>

                <button
                  onClick={proceed}
                  disabled={loading}
                  className="px-5 py-2 rounded-lg bg-gradient-to-r from-green-500 to-green-600 font-semibold shadow-md hover:from-green-400 hover:to-green-500 transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {loading && (
                    <motion.span
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.8,
                        ease: "linear",
                      }}
                    />
                  )}
                  {loading ? "Processing..." : "Proceed"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ConfirmContext.Provider>
  );
};

export const useConfirm = () => useContext(ConfirmContext);
export default ConfirmProvider;
