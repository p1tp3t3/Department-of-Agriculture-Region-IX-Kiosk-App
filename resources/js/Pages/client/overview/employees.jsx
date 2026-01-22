import TabBtn from "@/Components/button/tab-btn"
import SearchBar from "@/Components/input/search-bar"
import EmployeeList from "@/Components/list/client/employee-list"
import OverviewLayout from "@/Layouts/overview-layout"
import { List } from "lucide-react"
import { useEffect, useState } from "react"

const Employee = (props) => {
    const [tab, setTab] = useState([{
              value: '',
              label: 'All Departments',
              icon: <List className="w-4 h-4" />
          }]),
          [activeTab, setActiveTab] = useState('')

    useEffect(() => {
        setTab((prev) => [...prev, ...props.department_list])
    }, []);
    return (
        <OverviewLayout>
            <div className="grid gap-5">
                <div className="grid gap-2">
                    <div>
                        <TabBtn
                            list={tab}
                            option={activeTab}
                            onChange={setActiveTab}
                        />
                    </div>
                </div>
                <EmployeeList list={props.employee_list} />
            </div>
        </OverviewLayout>
    )
}

export default Employee