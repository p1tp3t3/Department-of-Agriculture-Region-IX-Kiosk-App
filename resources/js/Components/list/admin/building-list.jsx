import {
  Building2,
  Pencil,
  Trash2,
  FolderClosed,
  Plus,
  Check,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import { useContext, useState } from "react";
import ListContext from "@/context-provider/list-context";
import { useToast } from "@/context-provider/output-toast-context";
import { useConfirm } from "@/context-provider/confirmation-context";
import { Link } from "@inertiajs/react";
import TextField from "../../input/textfield";

const listVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const BuildingList = ({ list = [] }) => {
  return (
    <motion.div
      variants={listVariants}
      initial="hidden"
      animate="show"
      className="grid md:grid-cols-2 gap-4 pr-2"
    >
      {list.map((e) => (
        <div>
            <Card key={e.id} data={e} />
        </div>
      ))}
    </motion.div>
  );
};

const Card = ({ data }) => {
  const { setter } = useContext(ListContext);
  const { showToast } = useToast();
  const { showConfirm } = useConfirm();

  const [addingFloor, setAddingFloor] = useState(false);
  const [editingFloorId, setEditingFloorId] = useState(null);

  const [floorForm, setFloorForm] = useState({
    name: "",
    file: null,
  });

  /* ---------- Actions ---------- */

  const startAddFloor = () => {
    setFloorForm({ name: "", file: null });
    setAddingFloor(true);
    setEditingFloorId(null);
  };

  const startEditFloor = (floor) => {
    setFloorForm({ name: floor.name, file: null });
    setEditingFloorId(floor.id);
    setAddingFloor(false);
  };

  const cancelAction = () => {
    setAddingFloor(false);
    setEditingFloorId(null);
    setFloorForm({ name: "", file: null });
  };

  const saveFloor = () => {
    if (!floorForm.name) {
      showToast("Floor name is required", "error");
      return;
    }

    const formData = new FormData();
    formData.append("name", floorForm.name);
    if (floorForm.file) {
      formData.append("floor_plan", floorForm.file);
    }

    // 🔌 API HERE
    console.log(
      editingFloorId ? "Updating Floor" : "Creating Floor",
      formData
    );

    showToast("Floor saved successfully", "success");
    cancelAction();
  };

  const deleteBuilding = () => {
    showConfirm({
      title: `Delete ${data.name}`,
      message:
        "All floors and linked employees will be deleted. Are you sure?",
      onProceed: () => {
        console.log("Delete building", data.id);
      },
    });
  };

  return (
    <motion.div
      variants={cardVariants}
      className="
        relative p-5 rounded-xl border bg-white
        transition-all group hover:border-green-600 hover:shadow-lg
        flex gap-3
      "
    >
      {/* Delete Building */}
      <div className="absolute top-3 right-3">
        <button
          onClick={deleteBuilding}
          className="p-2 border rounded-lg hover:bg-red-50 text-red-600"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Icon */}
      <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
        <Building2 className="w-6 h-6 text-green-600" />
      </div>

      {/* Content */}
      <div className="grid gap-4 w-full">
        <div>
          <h3 className="text-lg font-semibold">{data.name}</h3>
          <p className="text-xs text-gray-500">{data.created_at}</p>
        </div>

        {/* Add / Edit Form */}
        {(addingFloor || editingFloorId) && (
          <div className="p-3 border rounded-lg bg-gray-50 grid gap-2">
            <TextField
                plc='Floor Name'
                val={floorForm.name}
                onChange={(e) =>
                    setFloorForm({ ...floorForm, name: e.target.value })
                }
                label="Floor Name"
            />
            <TextField
                onChange={(e) =>
                    setFloorForm({
                    ...floorForm,
                    file: e.target.files?.[0],
                })
              }
                label="Floor Plan"
                type="file"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={cancelAction}
                className="px-3 py-1 text-sm border rounded-md"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveFloor}
                className="px-3 py-1 text-sm bg-green-600 text-white rounded-md"
              >
                Save
              </button>
            </div>
          </div>
        )}

        {/* Floors */}
        {(!addingFloor && !editingFloorId) &&
        <div className="grid gap-2">
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium">Floor Directories</p>
            <button
              onClick={startAddFloor}
              className="flex items-center gap-1 text-xs border px-2 py-2 rounded-md"
            >
              <Plus className="w-4 h-4" /> New Floor
            </button>
          </div>

          {data.floor.map((f) => (
            <div key={f.id} className="flex gap-2 items-center">
              <Link
                href={`/building/${data.id}/floor-directory/${f.id}`}
                className="flex-1"
              >
                <div className="flex items-center justify-between text-sm px-3 py-2 border rounded-md hover:bg-green-600 hover:text-white transition">
                  <div className="flex items-center gap-2">
                    <FolderClosed className="w-4 h-4" />
                    {f.name}
                  </div>
                    <div className="px-2 py-1 bg-green-200 rounded-full text-xs text-green-700">
                        {f.count != 0 ? f.count : 'No'} {f.count == 1 ? 'Facility' : 'Facilities'}
                    </div>
                </div>
              </Link>

              <div className="flex gap-1">
                {editingFloorId === f.id ? (
                  <>
                    <button
                      onClick={saveFloor}
                      className="p-2 border rounded-md text-green-600"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      onClick={cancelAction}
                      className="p-2 border rounded-md"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEditFloor(f)}
                      className="p-2 border rounded-md"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button className="p-2 border rounded-md">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>}
      </div>
    </motion.div>
  );
};

export default BuildingList;
