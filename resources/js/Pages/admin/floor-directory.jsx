import NormalBtn from "@/Components/button/normal-btn";
import TabBtn from "@/Components/button/tab-btn";
import SearchBar from "@/Components/input/search-bar";
import DepartmentList from "@/Components/list/admin/department-list";
import AddBuildingModal from "@/Components/modal/submit/add/add-building-modal";
import AddFacilityModal from "@/Components/modal/submit/add/add-facility-modal";
import { ListProvider } from "@/context-provider/list-context";
import AuthLayout from "@/Layouts/auth-layout";
import { List, Plus, Building2, LayoutGrid } from "lucide-react";
import { useRef, useState, useEffect } from "react";


const AdminFloorDirectory = (props) => {
  const [activeTab, setActiveTab] = useState("");
  const [facility_list, setFacilityList] = useState(props.facility)
  const [addFacilityModal, setAddFacilityModal] = useState(false);
  const [addBuildingModal, setAddBuildingModal] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [tab, setTab] = useState([
    { value: "", label: "All Buildings", icon: <List className="w-4 h-4" /> }
  ])

  const dropdownRef = useRef(null);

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
        <AddBuildingModal
          open={addBuildingModal}
          onClose={() => setAddBuildingModal(!addBuildingModal)}
        />
        <AddFacilityModal
          open={addFacilityModal}
          onClose={() => setAddFacilityModal(!addFacilityModal)}
          building_id={props.building_id}
          floor_id={props.floor_id}
        />
        <div className="grid gap-6">
          <h1 className="text-2xl font-semibold">{props.title}</h1>

          <div className="grid gap-5">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="w-[15rem]">
                <SearchBar placeholder="Search by ID / Name" />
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
            <ListProvider setter={setFacilityList}>
              <DepartmentList phase={activeTab} list={facility_list} />
            </ListProvider>
          </div>
        </div>
      </AuthLayout>
    </>
  );
};

export default AdminFloorDirectory;
