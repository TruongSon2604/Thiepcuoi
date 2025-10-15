// import React, { useState } from "react";
// import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
// // import "./MapComponent.css"; // Import file CSS

// const containerStyle = {
//   width: "100%",
//   height: "400px",
// };

// const center = {
//   lat: 16.467, // Latitude của địa điểm
//   lng: 107.591, // Longitude của địa điểm
// };

// const MapComponent = () => {
//   const [mapLoaded, setMapLoaded] = useState(false);

//   const onLoad = () => {
//     setMapLoaded(true);
//   };

//   return (
//     <div className="map-container">
//       <div className="info-container">
//         <h3 className="gallery-title visible" style={{ marginBottom: 0, fontSize:'1.4rem' }}>
//           Địa điểm tổ chức
//         </h3>
//         <p className="address">Tại Nhà Hàng Tiệc Cưới Hoa Ngọc</p>
//         <p className="address">7XF4+287, Lộc Thùy, Phú Lộc, Thành phố Huế</p>

//         <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
//           <GoogleMap
//             mapContainerStyle={containerStyle}
//             center={center}
//             zoom={15}
//             onLoad={onLoad}
//           >
//             {mapLoaded && (
//               <Marker position={center} label="Nhà Hàng Hoa Ngọc" />
//             )}
//           </GoogleMap>
//         </LoadScript>

//         <button
//           className="direction-button"
//           onClick={() =>
//             window.open(
//               "https://www.google.com/maps?q=16.467,107.591",
//               "_blank"
//             )
//           }
//         >
//           Xem Chỉ Dẫn
//         </button>
//       </div>
//     </div>
//   );
// };

// export default MapComponent;
import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Cấu hình icon cho Marker (Leaflet không tự nhận icon mặc định trên React)
const markerIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [35, 45],
  iconAnchor: [17, 45],
  popupAnchor: [0, -45],
});

const center = [16.467, 107.591]; // Tọa độ

const MapComponent = () => {
  return (
    // <div className="info-card-container visible">
    <div className="info-card-container visible">
      <h5 className="gallery-title visible" style={{marginTop:'10px', marginBottom:'0px' }}>Địa điểm tổ chức</h5>
      <p>Tại Nhà Hàng Tiệc Cưới Hoa Ngọc</p>
      <p>7XF4+287, Lộc Thùy, Phú Lộc, Thành phố Huế</p>

      <MapContainer
        center={center}
        zoom={15}
        style={{ width: "100%", height: "400px" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"
        />
        <Marker position={center} icon={markerIcon}>
          <Popup>Nhà Hàng Hoa Ngọc</Popup>
        </Marker>
      </MapContainer>

      <button
        className="direction-button"
        onClick={() =>
          window.open(
            `https://www.openstreetmap.org/?mlat=${center[0]}&mlon=${center[1]}#map=18/${center[0]}/${center[1]}`,
            "_blank"
          )
        }
      >
        Xem Chỉ Dẫn
      </button>
    </div>
    // </div>
  );
};

export default MapComponent;
