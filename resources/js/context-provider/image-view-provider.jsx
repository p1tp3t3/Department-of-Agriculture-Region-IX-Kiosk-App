import ViewImageModal from "@/Components/modal/view/view-image-modal"
import { createContext, useContext, useState } from "react"

const ImageViewContext = createContext()

export const ImageViewProvider = ({ children }) => {
  const [open, setOpen] = useState(false)
  const [type, setType] = useState("single")
  const [src, setSrc] = useState("")
  const [list, setList] = useState([])
  const [index, setIndex] = useState(0)

  /* MAIN FUNCTION */
  const viewImage = (type, data, index) => {
    setType(type)

    if (type === "single") {
      setSrc(data)
      setList([])
    } else {
      setList(Array.isArray(data) ? data : [])
      setSrc('')
      setIndex(index)
    }

    setOpen(true)
  }

  const close = () => setOpen(false)

  return (
    <ImageViewContext.Provider value={{ viewImage }}>
      {children}

      {/* GLOBAL MODAL */}
      <ViewImageModal
        open={open}
        onClose={close}
        type={type}
        src={src}
        list={list}
        index={index}
      />
    </ImageViewContext.Provider>
  )
}

/* HOOK */
export const useImageViewer = () => useContext(ImageViewContext)