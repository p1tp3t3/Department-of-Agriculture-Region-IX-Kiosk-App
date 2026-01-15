import { useRef, useState } from "react";
import ProfilePicture from "../other/profile-picture";
import Cropper from "react-cropper";
import NormalBtn from "../button/normal-btn";


const ImageCrop = ({
  image = null,
  onSave = () => {},
  setFile = () => {},
  size = 10,
  rounded = false,
  defPic = null,
}) => {
  const cropperRef = useRef(null);
  const fileRef = useRef(null);
  const [preview, setPreview] = useState(null);

  /* Handle file select */
  const handleSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  /* Save cropped image */
  const handleSave = () => {
    const cropper = cropperRef.current?.cropper;
    if (!cropper) {
      console.error("Cropper not ready");
      return;
    }

    const canvas = cropper.getCroppedCanvas({
      width: 400,
      height: 400,
      imageSmoothingQuality: "high",
    });

    if (!canvas) {
      console.error("Canvas is null");
      return;
    }

    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);

        onSave(url);
        setFile(blob)
        cancelCrop();
      }
    }, "image/png");
  };


  /* Cancel crop */
  const cancelCrop = () => {
    setPreview(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className="grid gap-5">
      {/* Profile Picture */}
      {!preview && (
        <div className="flex flex-col items-center gap-3">
          <ProfilePicture
            src={image || defPic || preview}
            size={size}
            rounded={rounded}
            border={{ size: 4, color: "green" }}
          />

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleSelect}
          />

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="text-sm font-medium text-green-600 hover:text-green-700 transition"
          >
            Change Photo
          </button>
        </div>
      )}

      {/* Cropper */}
      {preview && (
        <>
          <div className="rounded-xl overflow-hidden border bg-gray-50">
            <Cropper
            ref={cropperRef}
            src={preview}
            style={{ height: 300, width: "100%" }}
            initialAspectRatio={1}
            aspectRatio={1}
            guides={false}
            viewMode={1}
            zoomable={false}
            zoomOnWheel={false}
            zoomOnTouch={false}
          />

          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <NormalBtn variant="outline" onClick={cancelCrop}>
              Cancel
            </NormalBtn>

            <NormalBtn onClick={handleSave}>
              Save Photo
            </NormalBtn>
          </div>
        </>
      )}
    </div>
  );
};

export default ImageCrop;
