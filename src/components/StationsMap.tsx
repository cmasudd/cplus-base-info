import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect } from 'react';

// Fix default marker icon issue with webpack
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom icons for different station types
const createCustomIcon = (type: 'air' | 'water' | 'level') => {
  const colors = {
    air: '#48C9B0',
    water: '#3498DB',
    level: '#9B59B6'
  };
  
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${colors[type]};
        width: 32px;
        height: 32px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 4px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <span style="
          transform: rotate(45deg);
          color: white;
          font-size: 16px;
          font-weight: bold;
        ">
          ${type === 'air' ? '🌪' : type === 'water' ? '💧' : '📏'}
        </span>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
};

const airIcon = createCustomIcon('air');
const waterIcon = createCustomIcon('water');
const levelIcon = createCustomIcon('level');

interface Station {
  name: string;
  position: [number, number];
  type: 'air' | 'water' | 'level';
  description: string;
}

const stations: Station[] = [
  // Yerba Loca
  {
    name: "Estación Aire Yerba Loca",
    position: [-33.307222, -70.320556],
    type: "air",
    description: "Monitoreo de calidad de aire en Santuario Yerba Loca"
  },
  {
    name: "Estación Nivel Yerba Loca",
    position: [-33.306944, -70.320833],
    type: "level",
    description: "Monitoreo de nivel de agua en Santuario Yerba Loca"
  },
  // Laguna Batuco
  {
    name: "Estación Aire Laguna Batuco",
    position: [-33.197778, -70.835556],
    type: "air",
    description: "Monitoreo de calidad de aire en Laguna Batuco"
  },
  {
    name: "Estación Agua y Nivel Laguna Batuco",
    position: [-33.198889, -70.832778],
    type: "water",
    description: "Monitoreo de calidad de agua y nivel en Laguna Batuco"
  },
  // Laguna Carén
  {
    name: "Estación Aire Laguna Carén",
    position: [-33.434444, -70.857778],
    type: "air",
    description: "Monitoreo de calidad de aire en Laguna Carén"
  },
  {
    name: "Estación Nivel Laguna Carén",
    position: [-33.434167, -70.845556],
    type: "level",
    description: "Monitoreo de nivel de agua en Laguna Carén"
  },
  // Parque Trapiche
  {
    name: "Estación Agua y Nivel Parque Trapiche",
    position: [-33.596389, -70.897222],
    type: "water",
    description: "Monitoreo de calidad de agua y nivel en Humedal Parque Trapiche"
  },
  // Laguna Aculeo
  {
    name: "Estación Nivel Laguna Aculeo",
    position: [-33.849167, -70.938889],
    type: "level",
    description: "Monitoreo de nivel de agua en Laguna Aculeo"
  }
];

const StationsMap = () => {
  useEffect(() => {
    // Fix for Leaflet in React
    const style = document.createElement('style');
    style.innerHTML = `
      .leaflet-container {
        height: 100%;
        width: 100%;
        z-index: 1;
      }
      .custom-marker {
        background: transparent !important;
        border: none !important;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="w-full h-[600px] rounded-xl overflow-hidden border-2 border-gray-200 dark:border-gray-800 shadow-lg">
      <MapContainer
        center={[-33.45, -70.65]}
        zoom={10}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {stations.map((station, index) => (
            <Marker
              key={index}
              position={station.position}
              icon={station.type === 'air' ? airIcon : station.type === 'water' ? waterIcon : levelIcon}
            >
              <Popup>
                <div className="p-2">
                  <h3 className="font-bold text-deep-blue mb-1">{station.name}</h3>
                  <p className="text-sm text-dark-slate">{station.description}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    {station.position[0].toFixed(4)}°, {station.position[1].toFixed(4)}°
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </>
      </MapContainer>
    </div>
  );
};

export default StationsMap;
