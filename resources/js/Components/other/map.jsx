import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import { LocateFixed } from "lucide-react";

function RecenterMap({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      console.log(position)
      map.setView(position, 17);
    }
  }, [position, map]);

  return null;
}

function GoToPinnedLocationButton({ position, label, setPosition, address, select, setSelect }) {
  const map = useMap();

  const handleGoToLocation = () => {
    setSelect(address)
    if (position) {
      setPosition(position);   // this moves the marker too
      map.setView(position, 17);
    }
  };

  return (
    <button
      type="button"
      onClick={handleGoToLocation}
      style={{
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        padding: "8px 12px",
        cursor: "pointer",
        fontWeight: "600",
        boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
        display: 'flex',
        gap: '5px',
        alignItems: 'center',
      }}
      className={`transition-all ${select ? 'bg-green-600 text-white' : 'bg-white'}`}
    >
      <LocateFixed /> {label}
    </button>
  );
}

export default function Map({
  label = "Zamboanga City",
}) {

  const location = {
    zambo: [6.9037946, 122.07872],
    pagadian: [7.8497, 123.4609]
  };
  const [position, setPosition] = useState(location.zambo);
  const [select, setSelect] = useState('zambo')


  return (
    <div className="grid gap-3 z-0">
      <div className="text-[1.3em] text-gray-900">{label}</div>
      <div className="relative">
        <MapContainer
          center={position}
          zoom={13}
          scrollWheelZoom={false}
          style={{ height: "600px", width: "100%" }}
        >
          <RecenterMap position={position} />

          <div className="absolute z-[10000] top-[10px] right-[10px] grid gap-2">
            <GoToPinnedLocationButton
              position={location.zambo}
              label="Zamboanga City"
              setPosition={setPosition}
              address='zambo'
              setSelect={setSelect}
              select={select == 'zambo'}
            />
            <GoToPinnedLocationButton
              position={location.pagadian}
              label="Pagadian City"
              setPosition={setPosition}
              address='pagadian'
              select={select == 'pagadian'}
              setSelect={setSelect}
            />
          </div>

          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationMarker
            position={location.zambo}
            img='building_69aa6c0629c20.jfif'
            agency="Department of Agriculture Region IX Zamboanga City (Satellite)"
            address='55 General Vicente Alvarez St, Zamboanga City, 7000 Zamboanga del Sur'
          />
          <LocationMarker
            position={location.pagadian}
            img='da-pagadian-city.png'
            agency="Department of Agriculture Region IX Pagadian City (Main)"
            address='RFX6+V8X, Pagadian City, 7016 Zamboanga del Sur'
          />
        </MapContainer>
      </div>
    </div>
  );
}

const LocationMarker = ({ position, img, agency, address }) => {
    return (
        <Marker position={position}>
            <Popup>
                <div className="grid gap-1">
                    <div className="h-[15rem] overflow-hidden rounded-lg">
                        <img
                            src={`/${img}`}
                            alt=""
                            className="object-cover h-full w-full"
                        />
                    </div>
                    <div className="grid gap-1 mt-2">
                        <div className="text-[1.1em] text-gray-900 font-bold text-center">
                            {agency}
                        </div>
                        <hr />
                        <div className="text-[0.9em] text-gray-900">
                            - {address}
                        </div>
                    </div>
                </div>
            </Popup>
        </Marker>
    )
}