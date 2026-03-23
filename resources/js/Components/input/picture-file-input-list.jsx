import { useRef, useState } from "react"
import { Upload, Trash2 } from "lucide-react"

const PictureFileInputList = ({
  value = [],
  onChange,
  limit = null,
  label = 'label',
  name = ''
}) => {

  const inputRef = useRef()

  const [images, setImages] = useState(value)
  const [dragIndex, setDragIndex] = useState(null)

  /* ADD FILES */
  const handleChange = (e) => {
    const files = Array.from(e.target.files || [])

    let updated = [...images, ...files]

    if (limit) {
      updated = updated.slice(0, limit)
    }

    setImages(updated)
    onChange?.(updated)
  }

  /* REMOVE */
  const removeImage = (index) => {
    const updated = images.filter((_, i) => i !== index)
    setImages(updated)
    onChange?.(updated)
  }

  /* DRAG START */
  const handleDragStart = (index) => {
    setDragIndex(index)
  }

  /* DRAG ENTER (REORDER HERE) */
  const handleDragEnter = (index) => {
    if (dragIndex === null || dragIndex === index) return

    const updated = [...images]
    const draggedItem = updated[dragIndex]

    updated.splice(dragIndex, 1)
    updated.splice(index, 0, draggedItem)

    setDragIndex(index)
    setImages(updated)
    onChange?.(updated)
  }

  /* DRAG END */
  const handleDragEnd = () => {
    setDragIndex(null)
  }

  /* PREVIEW */
  const getSrc = (img) => {
    if (typeof img === "string") return img
    return URL.createObjectURL(img)
  }

  return (
    <div className="grid gap-4">
      <div className="text-[0.9em]">
        {label}
      </div>
      {/* UPLOAD */}
      <div
        onClick={() => inputRef.current.click()}
        className="
          border-2 border-dashed rounded-lg p-6
          text-center cursor-pointer
          hover:border-green-400 transition
        "
      >
        <Upload className="mx-auto w-6 h-6 text-gray-400 mb-2" />
        <p className="text-sm text-gray-600">
          Click to upload images
        </p>

        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*"
          hidden
          onChange={handleChange}
          name={name}
        />
      </div>

      {/* GRID */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">

          {images.map((img, index) => (
            <div
              key={index}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragEnter={() => handleDragEnter(index)}
              onDragEnd={handleDragEnd}
              className={`
                relative border rounded-md overflow-hidden
                cursor-move group
                ${dragIndex === index ? "opacity-50 scale-95" : ""}
              `}
            >
              <img
                src={getSrc(img)}
                alt=""
                className="w-full h-28 object-cover pointer-events-none"
              />

              {/* DELETE */}
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="
                  absolute top-1 right-1
                  bg-black/60 text-white p-1 rounded
                  transition
                "
              >
                <Trash2 className="w-4 h-4" />
              </button>

              {/* DRAG LABEL */}
              <div className="
                absolute bottom-1 left-1
                text-[10px] bg-black/50 text-white px-1 rounded
              ">
                Drag
              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  )
}

export default PictureFileInputList