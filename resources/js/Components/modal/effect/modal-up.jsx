import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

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

const ModalUp = ({ open, onClose, title, children, center = false, modaClassName = '', outerClose = false, enableOverflowControl = true }) => {

  if(enableOverflowControl) document.body.style.overflow = open ? 'hidden' : 'auto'
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={`
            fixed inset-0 z-50 flex justify-center bg-black/40 backdrop-blur-sm
            overflow-y-auto py-5
            ${center ? "items-center" : "items-start"}
          `}
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          {/* Overlay */}
          <motion.div
            className="absolute inset-0"
            onClick={outerClose ? onClose : ()=>{}}
          />

          {/* Modal */}
          <motion.div
            className={`
              relative
              inline-flex
              flex-col
              bg-white
              rounded-xl
              shadow-xl
              p-5
              z-10
              ${modaClassName}
            `}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Header */}
            {(title || onClose) && (
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  {title}
                </h2>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Content */}
            <div>
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ModalUp;
