import TabBtn from "@/Components/button/tab-btn"
import DropDownField from "@/Components/input/dropdown"
import SearchBar from "@/Components/input/search-bar"
import EmployeeList from "@/Components/list/admin/employee-list"
import AddEmployeeModal from "@/Components/modal/submit/add/add-employee-modal"
import AuthLayout from "@/Layouts/auth-layout"
import { List, Plus } from "lucide-react"
import { useContext, useEffect, useState } from "react"
import { Users, Building2, Settings } from "lucide-react";
import { ListProvider } from "@/context-provider/list-context"
import NormalBtn from "@/Components/button/normal-btn"
import EditEmployeeModal from "@/Components/modal/submit/edit/edit-employee-modal"



const AdminEmployee = (props) => {
    const [addEmpModal, openAddEmpModal] = useState(false),
          [editEmpModal, openEditEmpModal] = useState(false),
          [activeTab, setActiveTab] = useState(''),
          [data, setData] = useState(null),
          [tab, setTab] = useState([{
              value: '',
              label: 'All Departments',
              icon: <List className="w-4 h-4" />
          }]),
          [employee_list, setEmployeeList] = useState(props.employee_list)

    /* Close dropdown when clicking outside */
    useEffect(() => {
        setTab((prev) => [...prev, ...props.department_list])
    }, []);

    const handleEditEmpProfile = (data) => {
        setData(data)
        openEditEmpModal(!editEmpModal)
    }
    return (
        <>
        <AuthLayout>
            <EditEmployeeModal
                open={editEmpModal}
                onClose={() => openEditEmpModal(!editEmpModal)}
                positions={props.position_list}
                departments={props.department_list}
                data={data}
                setter={setEmployeeList}
            />
            <AddEmployeeModal
                open={addEmpModal}
                onClose={() => openAddEmpModal(!addEmpModal)}
                positions={props.position_list}
                departments={props.department_list}
                setter={setEmployeeList}
            />
            <div className="grid gap-6">
                <div>
                    <h1 className="text-2xl font-semibold">Manage Employees</h1>
                </div>
                <div className="grid gap-5">
                    <div className="flex justify-between">
                        <div className="flex gap-2">
                            <div className="w-[15rem]">
                                <SearchBar
                                    onSearch={(e) => {
                                        const raw = props.employee_list
                                        const val = e.target.value.toLowerCase()

                                        setEmployeeList((val != '') 
                                        ? employee_list.filter((el, _) => {
                                            const name = `${el.first_name} ${el.middle_name} ${el.last_name}`.toLowerCase(),
                                                  id = el.id_number.toLowerCase()

                                            return name.includes(val) || id.includes(val)
                                        }) : raw)
                                    }}
                                />
                            </div>
                            <div>
                                <DropDownField
                                    def='Select Department'
                                    list={props.department_list}
                                />
                            </div>
                        </div>
                        <div className="flex-shrink-0">
                            <NormalBtn onClick={() => openAddEmpModal(!addEmpModal)}>
                               <Plus /> New Employee
                            </NormalBtn>
                        </div>
                    </div>
                    <div>
                        <ListProvider editInfo={handleEditEmpProfile} setter={setEmployeeList}>
                            <EmployeeList list={employee_list} />
                        </ListProvider>
                    </div>
                </div>
            </div>
        </AuthLayout>
        </>
    )
}

export default AdminEmployee