import React, { useState } from 'react';

const categories = ['Auto', 'Car', 'Truck', 'Bus'];
const statuses = ['Available', 'Unavailable'];

export default function Sidebar({ onAddFleet }) {
  const [regNo, setRegNo] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [driverName, setDriverName] = useState('');
  const [availability, setAvailability] = useState(statuses[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!regNo.trim() || !driverName.trim()) {
      alert('Vehicle Registration Number and Driver Name are required');
      return;
    }

    onAddFleet({
      regNo: regNo.trim(),
      category,
      driverName: driverName.trim(),
      availability
    });

    setRegNo('');
    setDriverName('');
    setCategory(categories[0]);
    setAvailability(statuses[0]);
  };

  return (
    <aside style={{ borderRight: '1px solid #eee', paddingRight: 16 }}>
      <h3>Add Fleet</h3>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 8 }}>
        <input
          type="text"
          placeholder="Vehicle Registration Number"
          value={regNo}
          onChange={(e) => setRegNo(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Driver Name"
          value={driverName}
          onChange={(e) => setDriverName(e.target.value)}
        />
        <select value={availability} onChange={(e) => setAvailability(e.target.value)}>
          {statuses.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button type="submit">Add Fleet</button>
      </form>
    </aside>
  );
}
