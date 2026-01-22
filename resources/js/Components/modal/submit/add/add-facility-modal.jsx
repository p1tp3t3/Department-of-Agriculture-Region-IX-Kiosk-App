import TextField from "@/Components/input/textfield"
import ModalUp from "../../effect/modal-up"
import DropDownField from "@/Components/input/dropdown"
import LoaderBtn from "@/Components/button/loader-btn"
import TextArea from "@/Components/input/textarea"
import { useState } from "react"
import { APICall } from "@/helpers/api-caller"

const AddFacilityModal = (props) => {

    const [data, setData] = useState({
            name: '',
            is_department: '',
            building_id: props.building_id,
            floor_id: props.floor_id,
            picture: '',
            description: ''
          })
    const handleSubmit = (e) => {
        e.preventDefault()

        const formData = new FormData();

        Object.entries(data).forEach(([key, value]) => {
            if (value !== null && value !== "") {
                formData.append(key, value);
            }
        });
        
        new APICall({
            link: '/floor-directory/facility/add',
            data: formData,
            onSuccess: () => console.log('success'),
            onError: (e) => console.log(e.response.data),
        }).send()
    }
    
    const handleChange = (e) => {
        const { name, type, value, checked, files } = e.target;

        setData((prev) => ({
            ...prev,
            [name]:
            type === "checkbox"
                ? checked
                : type === "file"
                ? files?.[0] || null
                : value,
        }));
    };

    

    return (
        <ModalUp

            title='Add New Facility'
            open={props.open}
            onClose={props.onClose}
            modaClassName="w-[40rem]"
        >
            <div>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-5">
                        <TextField
                            label="Facility Name"
                            plc="I.T Department"
                            name="name"
                            val={data.name}
                            onChange={handleChange}
                        />

                        <div className="flex items-center gap-3 text-sm whitespace-nowrap">
                            <input
                                type="checkbox"
                                id="is_department"
                                name="is_department"
                                checked={data.is_department}
                                onChange={handleChange}
                            />
                            <label htmlFor="is_department">Is Department</label>
                        </div>
                        <TextField
                            label="Facility Picture"
                            type="file"
                            name="picture"
                            onChange={handleChange}
                        />
                        <TextArea
                            label="Description (Optional)"
                            plc="This is about this facility"
                            name="description"
                            rows={8}
                            val={data.description}
                            onChange={handleChange}
                        />

                        <LoaderBtn label='Create' variant="green" />
                    </div>
                </form>
            </div>
        </ModalUp>
    )
}

export default AddFacilityModal