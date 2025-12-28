import React from 'react';

function FleetCardBase({ fleet, updateDriver, toggleAvailability, deleteFleet }) {
  const { id, regNo, category, driverName, availability } = fleet;

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
      <img
        src="https://via.placeholder.com/320x160?text=Vehicle"
        alt="vehicle"
        style={{ width: '100%', borderRadius: 6, marginBottom: 8 }}
      />
      <div style={{ display: 'grid', gap: 6 }}>
        <div><strong>Reg No:</strong> {regNo}</div>
        <div><strong>Category:</strong> {category}</div>
        <div><strong>Driver:</strong> {driverName}</div>
        <div><strong>Status:</strong> {availability}</div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
        <button onClick={() => updateDriver(id)}>Update Driver</button>
        <button onClick={() => toggleAvailability(id)}>Change Availability</button>
        <button onClick={() => deleteFleet(id)}>Delete</button>
      </div>
    </div>
  );
}

const FleetCard = React.memo(FleetCardBase);
export default FleetCard;
