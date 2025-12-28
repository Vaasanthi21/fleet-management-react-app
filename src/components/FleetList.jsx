import React, { useMemo } from 'react';
import FleetCard from './FleetCard.jsx';

export default function FleetList({ fleets, handlers }) {
  const gridStyle = useMemo(
    () => ({
      display: 'grid',
      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
      gap: 16
    }),
    []
  );

  return (
    <main>
      <h3>Fleet</h3>
      <div style={gridStyle}>
        {fleets.map((fleet) => (
          <FleetCard
            key={fleet.id}
            fleet={fleet}
            updateDriver={handlers.updateDriver}
            toggleAvailability={handlers.toggleAvailability}
            deleteFleet={handlers.deleteFleet}
          />
        ))}
      </div>
    </main>
  );
}
