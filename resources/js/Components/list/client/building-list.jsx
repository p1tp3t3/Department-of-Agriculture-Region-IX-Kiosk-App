import { useImageViewer } from "@/context-provider/image-view-provider";
import { router } from "@inertiajs/react";
import {
  Layers,
  Folder,
  Building2,
  Layers2,
  LucideSquaresExclude,
  CircleAlert
} from "lucide-react";

/* ---------------- BUILDING LIST ---------------- */
const BuildingList = ({ list }) => {
  return (
    <section className="w-full grid grid-cols-1 xl:grid-cols-2 gap-4">
      {list.map((building) => (
        <BuildingCard key={building.id} data={building} />
      ))}
    </section>
  );
};

/* ---------------- BUILDING CARD ---------------- */
const BuildingCard = ({ data }) => {

  const { viewImage } = useImageViewer()

  return (
    <div className="bg-white rounded-lg shadow border overflow-hidden">
      {/* IMAGE HEADER */}
      <div className="relative h-[30em] sm:h-[22rem] lg:h-[28rem] xl:h-[32rem]">
        <img
          src={`/images/building/${data.picture}`}
          alt={data.name}
          className="w-full h-full object-cover"

        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"  onClick={() => viewImage('single', `/images/building/${data.picture}`)}></div>

        <div className="absolute bottom-4 left-4 sm:left-5 text-white pr-4">
          <h2 className="text-[1.2rem] sm:text-[1.5rem] lg:text-2xl font-semibold break-words">
            {data.name}
          </h2>

          <div className="flex items-center gap-2 text-xs sm:text-sm mt-1">
            <Layers className="w-4 h-4 text-green-400" />
            {data.floor.length} Floors
          </div>
        </div>
      </div>

      {/* FLOORS + DEPARTMENTS */}
      <div className="p-4 sm:p-6 space-y-6">
        {data.floor.map((floor) => (
          <FloorSection key={floor.id} floor={floor} buildingId={data.id} />
        ))}
      </div>
    </div>
  );
};

/* ---------------- FLOOR SECTION ---------------- */
const FloorSection = ({ floor, buildingId }) => {
  return (
    <div>
      {/* FLOOR TITLE */}
      <h3 className="flex items-center gap-2 font-semibold text-gray-800 mb-3 text-[0.95rem] sm:text-[1rem]">
        <Layers2 className="w-5 h-5 text-green-700 flex-shrink-0" />
        <span className="break-words">{floor.name}</span>
      </h3>

      {/* DEPARTMENTS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-0 sm:pl-7">
        {floor.facility.length !== 0 ? (
          floor.facility.map((dept, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-slate-50 border rounded-lg px-4 py-3 cursor-pointer transition-all hover:bg-gray-200 min-w-0"
              onClick={() =>
                router.visit(`/overview/building/${buildingId}/facility/${dept.id}`)
              }
            >
              <Building2 className="w-4 h-4 text-green-700 flex-shrink-0" />
              <span className="text-gray-700 text-[0.8em] sm:text-[0.9em] break-words">
                {dept.name}
              </span>
            </div>
          ))
        ) : (
          <div className="text-[0.85em] sm:text-[0.9em] flex gap-2 items-center text-gray-600">
            <CircleAlert className="w-5 h-5 flex-shrink-0" />
            <span>No Facilities Available</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default BuildingList;