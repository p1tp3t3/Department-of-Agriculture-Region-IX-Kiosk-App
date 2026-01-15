export const change = (e, setter) => {
    const name = e.target.name,
          value = e.target.value

    setter((prev) => ({
        ...prev,
        [name]: value
    }))
}

export function fileChange(
    event, 
    setPreview = () => {}, 
    setFile = () => {},
    crop = false
) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result); // base64 preview for CropperJS
            if(!crop) setFile(file);
        };
        reader.readAsDataURL(file);
    }
}