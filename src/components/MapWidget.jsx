import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export const MapWidget = ({ center, markerText = 'Точка' }) => (
  <div style={{ height: '350px', width: '100%' }}>
    <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={center}>
        <Popup>{markerText}</Popup>
      </Marker>
    </MapContainer>
  </div>
);