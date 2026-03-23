import {
  Building2,
  Pencil,
  Trash2,
  FolderClosed,
  Plus,
  Check,
  X,
  Loader2,
  Layers2,
  PictureInPicture,
} from "lucide-react";
import { motion } from "framer-motion";
import { useContext, useState } from "react";
import ListContext from "@/context-provider/list-context";
import { useToast } from "@/context-provider/output-toast-context";
import { useConfirm } from "@/context-provider/confirmation-context";
import { Link } from "@inertiajs/react";
import TextField from "../../input/textfield";
import { APICall } from "@/helpers/api-caller";
import { useImageViewer } from "@/context-provider/image-view-provider";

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
      className="grid gap-4"
    >
      {list.map((e) => (
        <div key={e.id}>
          <Card data={e} building_id={e.id} />
        </div>
      ))}
    </motion.div>
  );
};

const Card = ({ data, building_id }) => {
  const { setter } = useContext(ListContext);
  const { showToast } = useToast();
  const { showConfirm } = useConfirm();

  const [addingFloor, setAddingFloor] = useState(false);
  const [floor_list, setFloorList] = useState(data.floor);
  const [editingFloorId, setEditingFloorId] = useState(null);
  const [submit, setSubmit] = useState(false),
    [picSubmit, setPicSubmit] = useState(false);

  const { viewImage } = useImageViewer()

  const [floorForm, setFloorForm] = useState({
    name: "",
  });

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
    setFloorForm({ name: "" });
    setSubmit(false);
  };

  const saveFloor = (e) => {
    e.preventDefault();
    if (!floorForm.name) {
      showToast("Floor name is required", "error");
      return;
    }

    const formData = new FormData();
    formData.append("name", floorForm.name);
    formData.append("building_id", building_id);

    if (submit) return;

    setSubmit(true);
    new APICall({
      link: `/floor-directory/${editingFloorId ? "update" : "add"}`,
      method: "POST",
      data: formData,
      setter: (e) => setFloorList(e.list),
      onSuccess: () => {
        showToast("Floor saved successfully", "success");
        cancelAction();
      },
      onError: () => {
        showToast("There was an error while saving floor", "error");
        cancelAction();
      },
    }).fetch();
  };

  const deleteBuilding = () => {
    showConfirm({
      title: `Delete ${data.name}`,
      message:
        "All floors and linked employees together with services will be deleted. Are you sure?",
      onProceed: ({ done, setLoading }) => {
        setLoading(true);
        new APICall({
          link: "/building/delete",
          method: "POST",
          data: { id: data.id },
          setter: (e) => setter(e.list),
          onSuccess: () => {
            showToast("Selected Building Has Been Deleted Successfully", "success");
            setLoading(false);
            done();
          },
          onError: () => {
            showToast("There Was An Error While Deleting Selected Building", "error");
            setLoading(false);
            done();
          },
        }).fetch();
      },
    });
  };

  const deleteFloor = (floorId, name) => {
    showConfirm({
      title: `Delete ${name} In ${data.name}`,
      message: "All linked employees and services will be deleted. Are you sure?",
      onProceed: ({ done, setLoading }) => {
        setLoading(true);
        new APICall({
          link: "/floor-directory/delete",
          method: "POST",
          data: { id: floorId, building_id: building_id },
          setter: (e) => setFloorList(e.list),
          onSuccess: () => {
            showToast("Selected Floor Has Been Deleted Successfully", "success");
            setLoading(false);
            done();
          },
          onError: () => {
            showToast("There Was An Error While Deleting Selected Floor", "error");
            setLoading(false);
            done();
          },
        }).fetch();
      },
    });
  };

  const handleBuildingUpdatePic = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("id", data.id);

    if (picSubmit) return;
    setPicSubmit(true);

    new APICall({
      link: "/building/update",
      method: "POST",
      data: formData,
      setter: (e) => setter(e.list),
      onSuccess: () => {
        showToast(`${data.name} Picture Has Been Updated Successfully`, "success");
        setPicSubmit(false);
      },
      onError: () => {
        showToast(`There Was An Error While Updating ${data.name} Picture`, "error");
        setPicSubmit(false);
      },
    }).fetch();
  };

  return (
    <motion.div
      variants={cardVariants}
      className="
        relative rounded-xl border bg-white p-4 sm:p-5
        transition-all group hover:border-green-600 hover:shadow-lg
        flex flex-col xl:flex-row gap-4
      "
    >
      {/* Top-right delete building */}
      <div className="absolute top-3 right-3 z-[7]">
        <button
          onClick={deleteBuilding}
          className="p-2 border rounded-lg bg-white hover:bg-red-50 text-red-600"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Image section */}
      <div className="w-full xl:w-[22rem] flex-shrink-0 relative">
        <div className="w-full overflow-hidden h-[12rem] sm:h-[16rem] xl:h-[18rem] rounded-lg relative">
          <img
            src={`/images/building/${data.picture}`}
            className="object-cover w-full h-full"
            alt=""
            onClick={() => viewImage('single', `/images/building/${data.picture}`)}
          />
        </div>

        <div className="absolute top-2 left-2 sm:left-auto sm:right-3">
          <button
            type="button"
            onClick={() => document.getElementById(`building-${data.id}`).click()}
            className="p-2 border rounded-lg bg-white hover:bg-green-50 text-green-600"
          >
            <PictureInPicture className="w-4 h-4" />
          </button>
          <input
            type="file"
            onChange={handleBuildingUpdatePic}
            id={`building-${data.id}`}
            className="hidden"
          />
        </div>
      </div>

      {/* Content */}
      <div className="grid gap-4 w-full min-w-0">
        <div className="flex items-start gap-3 pr-10">
          <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
            <Building2 className="w-6 h-6 text-green-600" />
          </div>

          <div className="min-w-0">
            <h3 className="text-lg font-semibold break-words">{data.name}</h3>
            <p className="text-xs text-gray-500">{data.created_at}</p>
          </div>
        </div>

        {(addingFloor || editingFloorId) && (
          <form
            className="p-3 border rounded-lg bg-gray-50 grid gap-3"
            onSubmit={saveFloor}
          >
            <TextField
              plc="Floor Name"
              val={floorForm.name}
              onChange={(e) =>
                setFloorForm({ ...floorForm, name: e.target.value })
              }
              label="Floor Name"
            />

            <div className="flex flex-col sm:flex-row justify-end gap-2">
              <button
                type="button"
                onClick={cancelAction}
                className="px-3 py-2 text-sm border rounded-md"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submit}
                aria-busy={submit}
                aria-disabled={submit}
                className="transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed px-3 py-2 text-sm bg-green-600 text-white rounded-md flex items-center justify-center gap-1"
              >
                {submit ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Please Wait...
                  </>
                ) : (
                  "Save"
                )}
              </button>
            </div>
          </form>
        )}

        {!addingFloor && !editingFloorId && (
          <div className="grid gap-3">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <p className="text-sm font-medium">Floor Directories</p>
              <button
                onClick={startAddFloor}
                className="flex items-center gap-1 text-xs border px-3 py-2 rounded-md w-full sm:w-auto justify-center sm:justify-start"
              >
                <Plus className="w-4 h-4" /> New Floor
              </button>
            </div>

            <div className="grid gap-2">
              {floor_list.map((f) => (
                <div
                  key={f.id}
                  className="flex sm:flex-row gap-2 sm:items-center"
                >
                  <Link
                    href={`/building/${data.id}/floor-directory/${f.id}`}
                    className="flex-1 min-w-0"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm px-3 py-2 border rounded-md hover:bg-green-600 hover:text-white transition">
                      <div className="flex items-center gap-2 min-w-0">
                        <Layers2 className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{f.name}</span>
                      </div>

                      <div className="px-2 py-1 bg-green-200 rounded-full text-xs text-green-700 self-start sm:self-auto">
                        {f.count != 0 ? f.count : "No"}{" "}
                        {f.count == 1 ? "Facility" : "Facilities"}
                      </div>
                    </div>
                  </Link>

                  <div className="flex gap-1 self-end sm:self-auto">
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
                          onClick={() => deleteFloor(f.id, f.name)}
                          className="p-2 border rounded-md z-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}

              {floor_list.length === 0 && (
                <div className="text-sm text-gray-500 border rounded-md px-3 py-4 text-center">
                  No floors added yet.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default BuildingList;