import { useEffect, useState } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

const ViewImageModal = ({
  open = false,
  onClose,
  type = "single",
  src = "",
  list = [],
  index = 0
}) => {

  /* KEYBOARD NAV */
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose?.()
    }

    if (open) window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >

          {/* BACKDROP */}
          <motion.div
            onClick={onClose}
            className="absolute inset-0 bg-black/80"
          />

          {/* MODAL */}
          <motion.div
            className="relative z-10 w-full max-w-5xl mx-4"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >

            {/* CLOSE */}
            <button
              onClick={onClose}
              className="absolute -top-10 right-0 text-white"
            >
              <X size={26} />
            </button>

            <div className="bg-black rounded-lg overflow-hidden">
              {type === "carousel" ? (
                <Carousel list={list} indx={index} />
              ) : (
                <ZoomableImage src={src} />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ========================= */
/* ZOOMABLE IMAGE */
/* ========================= */

const ZoomableImage = ({ src }) => {
  const [scale, setScale] = useState(1)

  const handleWheel = (e) => {
    e.preventDefault()
    const delta = e.deltaY * -0.001
    setScale((prev) => Math.min(Math.max(1, prev + delta), 4))
  }

  return (
    <motion.img
      src={src}
      onWheel={handleWheel}
      onDoubleClick={() => setScale(1)}
      style={{ scale }}
      className="w-full max-h-[80vh] object-contain cursor-zoom-in"
      drag={scale > 1}
      dragConstraints={{ left: -200, right: 200, top: -200, bottom: 200 }}
    />
  )
}

/* ========================= */
/* CAROUSEL */
/* ========================= */

const Carousel = ({ list = [], indx = 0 }) => {
  const [index, setIndex] = useState(indx)
  const [direction, setDirection] = useState(0)

  const paginate = (dir) => {
    setDirection(dir)
    setIndex((prev) =>
      dir === 1
        ? (prev === list.length - 1 ? 0 : prev + 1)
        : (prev === 0 ? list.length - 1 : prev - 1)
    )
  }
  

  /* KEYBOARD NAV */
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") paginate(1)
      if (e.key === "ArrowLeft") paginate(-1)
    }

    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [])

  if (!list.length) return null

  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0
    })
  }

  return (
    <div className="relative w-full h-[80vh] flex items-center justify-center bg-black overflow-hidden">

      {/* IMAGE */}
      <AnimatePresence custom={direction} mode="wait">
        <motion.div
          key={index}
          className="absolute w-full h-full flex items-center justify-center"
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.3 }}

          /* SWIPE */
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(e, info) => {
            if (info.offset.x > 100) paginate(-1)
            if (info.offset.x < -100) paginate(1)
          }}
        >
          <ZoomableImage src={list[index]} />
        </motion.div>
      </AnimatePresence>

      {/* BUTTONS */}
      <button
        onClick={() => paginate(-1)}
        className="absolute left-3 bg-black/50 text-white p-2 rounded-full"
      >
        <ChevronLeft />
      </button>

      <button
        onClick={() => paginate(1)}
        className="absolute right-3 bg-black/50 text-white p-2 rounded-full"
      >
        <ChevronRight />
      </button>

      {/* INDICATOR */}
      <div className="absolute bottom-3 flex gap-1">
        {list.map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full ${
              i === index ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default ViewImageModal