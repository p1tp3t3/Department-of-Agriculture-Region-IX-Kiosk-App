import DropDownField from "@/Components/input/dropdown"
import EmployeeList from "@/Components/list/client/employee-list"
import OverviewLayout from "@/Layouts/overview-layout"


const Employee = (props) => {
    return (
        <OverviewLayout>
            <div className="grid gap-5">
                <div className="flex gap-2">
                    <div>
                        <DropDownField
                            def='Select Department'
                            list={props.department_list}
                        />
                    </div>
                </div>
                <EmployeeList list={props.employee_list} />
            </div>
        </OverviewLayout>
    )
}

export default Employee