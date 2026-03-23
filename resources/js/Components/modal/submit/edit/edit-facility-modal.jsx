import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import DropDownField from "@/Components/input/dropdown"
import LoaderBtn from "@/Components/button/loader-btn"
import TextArea from "@/Components/input/textarea"
import { useEffect, useState } from "react"
import { APICall } from "@/helpers/api-caller"
import { useToast } from "@/context-provider/output-toast-context"
import PictureFileInputList from "@/Components/input/picture-file-input-list"

const EditFacilityModal = (props) => {
    const [floor, setFloor] = useState(props.floor),
          [submit, setSubmit] = useState(false),
          [images, setImages] = useState([]),
          [formKey, setFormKey] = useState(0),
          [data, setData] = useState({
            name: '',
            building: '',
            floor: '',
            picture: '',
            description: '',
            location: []
          })

    useEffect(() => {
        if (props.open && props.data) {
            const location = props.data.location
            setData({
                name: props.data.name || '',
                building: props.data.building_id || '',
                floor: props.data.floor_id || '',
                picture: '',
                description: props.data.description || ''
            })
            setImages(location != null ? JSON.parse(location).map((el) => `/images/facility-location/${el}`) : [])
            console.log(location)

            setFloor(
                props.floor.filter((el) => el.building == props.data.building_id)
            )

            setFormKey((prev) => prev + 1)
        }
    }, [props.open, props.data, props.floor])

    const { showToast } = useToast()

    const resetForm = () => {
        setData({
            name: '',
            building: '',
            floor: '',
            picture: '',
            description: ''
        })
        setFloor(props.floor)
        setFormKey((prev) => prev + 1)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (submit) return

        setSubmit(true)

        const formData = new FormData()

        Object.entries(data).forEach(([key, value]) => {
            if (value !== null && value !== "") {
                formData.append(key, value)
            }
        })

        formData.append('id', props.data?.facility_id)

        /* 🔥 FIX START */

        // existing images (strings)
        const existing = images.filter(img => typeof img === "string")
            existing.forEach((img, i) => {
            // send only filename
            const filename = img.split('/').pop()
            formData.append(`existing_location[${i}]`, filename)
        })

        // new uploads (File)
        const files = images.filter(img => img instanceof File)
            files.forEach((file, i) => {
            formData.append(`location[${i}]`, file)
        })

        /* 🔥 FIX END */

        new APICall({
            link: '/floor-directory/facility/update',
            data: formData,
            method: 'POST',
            setter: (e) => props.setter(e.list),
            onSuccess: () => {
                showToast(`${props.data.name}'s Information Has Been Updated Successfully`, 'success')
                setSubmit(false)
                resetForm()
                props.onClose(!props.open)
            },
            onError: () => {
                showToast(`There Was An Error While Updating ${props.data.name}'s Information`, 'error')
                setSubmit(false)
            },
        }).fetch()
    }
    
    const handleChange = (e) => {
        const { name, type, value, checked, files } = e.target

        setData((prev) => ({
            ...prev,
            [name]:
                type === "checkbox"
                    ? checked
                    : type === "file"
                    ? files?.[0] || null
                    : value,
        }))
    }

    return (
        <ModalUp
            title={`Edit Office ${props.data?.name}`}
            open={props.open}
            onClose={() => props.onClose(!props.open)}
            modaClassName="w-[40rem]"
        >
            <div>
                <form onSubmit={handleSubmit} key={formKey}>
                    <div className="grid gap-5">
                        <TextField
                            label="Office Name"
                            name="name"
                            onChange={handleChange}
                            required={false}
                            val={data.name}
                        />
                        <div className="flex gap-3">
                            <DropDownField
                                def="Select Building"
                                list={props.building}
                                name="building"
                                val={data.building}
                                onChange={(val) => {
                                    setData((prev) => ({
                                        ...prev,
                                        building: val.target.value,
                                        floor: ""
                                    }))
                                    setFloor(
                                        props.floor.filter((el) => el.building == val.target.value)
                                    )
                                }}
                            />

                            {data.building != '' &&
                                <DropDownField
                                    def="Select Floor"
                                    list={floor}
                                    name="floor"
                                    val={data.floor}
                                    onChange={(val) => {
                                        setData((prev) => ({
                                            ...prev,
                                            floor: val.target.value
                                        }))
                                    }}
                                />
                            }
                        </div>

                        <TextField
                            label="Office Picture"
                            type="file"
                            name="picture"
                            onChange={handleChange}
                            required={false}
                        />

                        <TextArea
                            label="Description (Optional)"
                            plc="This is about this facility"
                            name="description"
                            rows={8}
                            val={data.description}
                            onChange={handleChange}
                        />

                        <PictureFileInputList
                            value={images}
                            onChange={setImages}
                            name="location"
                            label="Office Location Pictures"
                        />
                        <LoaderBtn label='Save Changes' variant="green" load={submit} />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default EditFacilityModal