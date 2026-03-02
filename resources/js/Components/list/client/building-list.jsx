import { router } from "@inertiajs/react";
import { Layers, Folder, Building2, Layers2, LucideSquaresExclude, CircleAlert } from "lucide-react";

/* ---------------- BUILDING LIST ---------------- */
const BuildingList = ({ list }) => {
  return (
    <section className="w-full grid grid-cols-2 gap-3">
      {list.map((building) => (
        <BuildingCard key={building.id} data={building} />
      ))}
    </section>
  );
};

/* ---------------- BUILDING CARD ---------------- */
const BuildingCard = ({ data }) => {
  return (
    <div className="bg-white rounded-lg shadow border overflow-hidden">
      {/* IMAGE HEADER */}
      <div className="relative h-[22rem]">
        <img
          src={`/images/building/${data.picture}`}
          alt={data.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-4 left-5 text-white">
          <h2 className="text-2xl font-semibold">{data.name}</h2>
          <div className="flex items-center gap-2 text-sm mt-1">
            <Layers className="w-4 h-4 text-green-400" />
            {data.floor.length} Floors
          </div>
        </div>
      </div>

      {/* FLOORS + DEPARTMENTS */}
      <div className="p-6 space-y-6">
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
      <h3 className="flex items-center gap-2 font-semibold text-gray-800 mb-3">
        <Layers2 className="w-5 h-5 text-green-700" />
        {floor.name}
      </h3>

      {/* DEPARTMENTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-7">
        {floor.facility.length != 0
        ?
        floor.facility.map((dept, i) => (
          <div
            key={i}
            className="flex items-center gap-3 bg-slate-50 border rounded-lg px-4 py-3"
            onClick={() => router.visit(`/overview/building/${buildingId}/facility/${dept.id}`)}
          >
            <Building2 className="w-4 h-4 text-green-700" />
            <span className="text-gray-700 text-sm">{dept.name}</span>
          </div>
        ))
        :
        <div className="text-[0.9em] flex gap-2 items-center">
            <CircleAlert className="w-5 h-5" /> No Facilities Available
        </div>}
      </div>
    </div>
  );
};

export default BuildingList;
