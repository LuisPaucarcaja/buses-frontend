import type { Bus } from "../models/Bus";


interface Props {
  buses: Bus[];
  onSelect: (id: number) => void;
}

export const BusTable = ({ buses, onSelect }: Props) => {
  return (
      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Bus #</th>
              <th>Plate</th>
              <th>Brand</th>
              <th>Features</th>
              <th className="text-end">Action</th>
            </tr>
          </thead>

          <tbody>
            {buses.map(bus => (
              <tr key={bus.id}>
                <td className="fw-semibold">{bus.busNumber}</td>
                <td>{bus.plate}</td>
                <td>{bus.brand}</td>
                <td className="text-truncate" style={{ maxWidth: 220 }}>
                  {bus.features}
                </td>
                <td className="text-end">
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => onSelect(bus.id)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
  );
};