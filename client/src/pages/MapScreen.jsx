import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
const customIcon = new L.DivIcon({
  html: `<div style="width:28px;height:28px;background:#6366f1;border-radius:50%;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;font-size:14px;">🗳️</div>`,
  className: '',
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

export default function MapScreen() {
  const [booths, setBooths] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCities();
    fetchBooths();
  }, []);

  const fetchCities = async () => {
    try {
      const res = await fetch('/api/booths/cities');
      const data = await res.json();
      setCities(data);
    } catch (err) {
      console.error('Failed to fetch cities:', err);
    }
  };

  const fetchBooths = async (city = '') => {
    setLoading(true);
    try {
      const url = city ? `/api/booths?city=${encodeURIComponent(city)}` : '/api/booths';
      const res = await fetch(url);
      const data = await res.json();
      setBooths(data);
    } catch (err) {
      console.error('Failed to fetch booths:', err);
      setBooths([]);
    }
    setLoading(false);
  };

  const handleCityChange = (city) => {
    setSelectedCity(city);
    fetchBooths(city);
  };

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '12px 12px' }}>
      <h2 style={{ marginBottom: 4, paddingLeft: 4 }}>🗺️ Polling Booths</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: 12, paddingLeft: 4 }}>
        Explore polling stations across India
      </p>

      {/* Filter */}
      <div className="map-filter">
        <select
          className="input"
          value={selectedCity}
          onChange={e => handleCityChange(e.target.value)}
          style={{ width: '100%' }}
          id="select-city-filter"
        >
          <option value="">All Cities ({booths.length} booths)</option>
          {cities.map(c => (
            <option key={c.city} value={c.city}>{c.city} ({c.booth_count})</option>
          ))}
        </select>
      </div>

      {/* Map */}
      <div className="map-container" id="polling-map">
        <MapContainer
          center={[20.5937, 78.9629]}
          zoom={5}
          style={{ width: '100%', height: '100%' }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {booths.map(booth => (
            <Marker
              key={booth.id}
              position={[booth.latitude, booth.longitude]}
              icon={customIcon}
            >
              <Popup>
                <div className="booth-popup">
                  <h4>{booth.name}</h4>
                  <p>📍 {booth.address}</p>
                  <p>🏷️ Booth: {booth.booth_number}</p>
                  <p>🗳️ {booth.constituency}</p>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${booth.latitude},${booth.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get Directions →
                  </a>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </motion.div>
  );
}
