import NormalBtn from "@/Components/button/normal-btn";
import TabBtn from "@/Components/button/tab-btn";
import SearchBar from "@/Components/input/search-bar";
import DepartmentList from "@/Components/list/admin/department-list";
import AddBuildingModal from "@/Components/modal/submit/add/add-building-modal";
import AddFacilityModal from "@/Components/modal/submit/add/add-facility-modal";
import EditFacilityModal from "@/Components/modal/submit/edit/edit-facility-modal";
import { ListProvider } from "@/context-provider/list-context";
import AuthLayout from "@/Layouts/auth-layout";
import { List, Plus, Building2, LayoutGrid } from "lucide-react";
import { useRef, useState, useEffect } from "react";


const AdminFloorDirectory = (props) => {
  const [activeTab, setActiveTab] = useState("");
  const [data, setData] = useState(null);
  const [facility_list, setFacilityList] = useState(props.facility)
  const [addFacilityModal, setAddFacilityModal] = useState(false);
  const [editFacilityModal, setEditFacilityModal] = useState(false);
  const [addBuildingModal, setAddBuildingModal] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [tab, setTab] = useState([
    { value: "", label: "All Buildings", icon: <List className="w-4 h-4" /> }
  ])

  const dropdownRef = useRef(null);


  const editFacility = (d) => {
    setEditFacilityModal(true)
    setData(d)
  }
  /* Close dropdown when clicking outside */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    setTab((prev) => [...prev, ...props.building])


    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <AuthLayout>
        <EditFacilityModal
          open={editFacilityModal}
          onClose={setEditFacilityModal}
          building_id={props.building_id}
          building={props.building}
          floor={props.floor_list}
          data={data}
          setter={setFacilityList}
        />
        <AddFacilityModal
          open={addFacilityModal}
          onClose={setAddFacilityModal}
          building_id={props.building_id}
          floor_id={props.floor_id}
          setter={setFacilityList}
        />
        <div className="grid gap-6">
          <h1 className="text-2xl font-semibold">{props.title}</h1>

          <div className="grid gap-5">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="w-[15rem]">
                <SearchBar
                    onSearch={(e) => {
                        const raw = props.facility
                        const val = e.target.value.toLowerCase()

                        setFacilityList((val != '') ? facility_list.filter((el, _) => el.name.toLowerCase().includes(val)) : raw)
                    }}
                />
              </div>

              {/* Create Dropdown */}
              <div className="relative">
                <NormalBtn onClick={() => setAddFacilityModal(!addFacilityModal)}>
                  <span className="flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    New Facility
                  </span>
                </NormalBtn>
              </div>
            </div>

            {/* Directory */}
            <ListProvider setter={setFacilityList} editInfo={editFacility}>
              <DepartmentList phase={activeTab} list={facility_list} />
            </ListProvider>
          </div>
        </div>
      </AuthLayout>
    </>
  );
};

export default AdminFloorDirectory;
