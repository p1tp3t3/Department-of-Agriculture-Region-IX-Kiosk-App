import DropDownField from "@/Components/input/dropdown"
import EmployeeList from "@/Components/list/client/employee-list"
import OverviewLayout from "@/Layouts/overview-layout"
import { useState } from "react"


const Employee = (props) => {
    const [employeeList, setEmployeeList] = useState(props.employee_list)

    const handleSelect = (e) => {
        setEmployeeList(() => {
            const raw = props.employee_list
            const v = e.target.value

            return (v == '') ? raw : raw.filter((el, _) => el.department_id == v)
        })
    }
    return (
        <OverviewLayout>
            <div className="grid gap-5">
                <div className="flex gap-2">
                    <div>
                        <DropDownField
                            def='Select Department'
                            list={props.department_list}
                            onChange={handleSelect}
                        />
                    </div>
                </div>
                <EmployeeList list={employeeList} />
            </div>
        </OverviewLayout>
    )
}

export default Employee