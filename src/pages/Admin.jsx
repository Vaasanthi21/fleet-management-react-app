import React, { useCallback, useMemo, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import FleetList from '../components/FleetList.jsx';

export default function Admin() {
  const [fleets, setFleets] = useState([]);

  const addFleet = useCallback((fleet) => {
    setFleets((prev) => [...prev, { ...fleet, id: crypto.randomUUID() }]);
  }, []);

  const updateDriver = useCallback((id) => {
    const name = prompt('Enter new driver name');
    if (!name || !name.trim()) {
      alert('Invalid driver name');
      return;
    }
    setFleets((prev) =>
      prev.map((f) => (f.id === id ? { ...f, driverName: name.trim() } : f))
    );
  }, []);

  const toggleAvailability = useCallback((id) => {
    setFleets((prev) =>
      prev.map((f) =>
        f.id === id
          ? { ...f, availability: f.availability === 'Available' ? 'Unavailable' : 'Available' }
          : f
      )
    );
  }, []);

  const deleteFleet = useCallback((id) => {
    const ok = confirm('Delete this vehicle?');
    if (!ok) return;
    setFleets((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const handlers = useMemo(
    () => ({ updateDriver, toggleAvailability, deleteFleet }),
    [updateDriver, toggleAvailability, deleteFleet]
  );

  return (
    <div>
      <Navbar />
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 16, padding: 16 }}>
        <Sidebar onAddFleet={addFleet} />
        <FleetList fleets={fleets} handlers={handlers} />
      </div>
    </div>
  );
}
