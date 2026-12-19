import { useEffect, useState } from "react";
import { createIncident, deleteIncident, fetchIncidents, updateIncident } from "./api";
import { IncidentForm } from "./components/IncidentForm";

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [error, setError] = useState("");

  const load = async (status = statusFilter) => {
    try {
      setError("");
      const data = await fetchIncidents({ status });
      setIncidents(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    load(statusFilter);
  }, [statusFilter]);

  const handleCreate = async (payload) => {
    await createIncident(payload);
    await load(statusFilter);
  };

  const handleStatusChange = async (id, status) => {
    await updateIncident(id, { status });
    await load(statusFilter);
  };

  const handleDelete = async (id) => {
    await deleteIncident(id);
    await load(statusFilter);
  };

  return (
    <main style={{ maxWidth: 760, margin: "40px auto", fontFamily: "system-ui, sans-serif" }}>
      <h1>Cloud Incident Tracker</h1>
      <IncidentForm onCreated={handleCreate} />

      <div style={{ marginBottom: 16 }}>
        <label>
          Status:{" "}
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="ALL">ALL</option>
            <option value="OPEN">OPEN</option>
            <option value="MITIGATING">MITIGATING</option>
            <option value="RESOLVED">RESOLVED</option>
          </select>
        </label>
      </div>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 10 }}>
        {incidents.map((item) => (
          <li key={item._id} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 6 }}>
            <strong>[{item.severity}] {item.serviceName}</strong> — {item.title}
            <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
              <select
                value={item.status}
                onChange={(e) => handleStatusChange(item._id, e.target.value)}
              >
                <option>OPEN</option>
                <option>MITIGATING</option>
                <option>RESOLVED</option>
              </select>
              <button onClick={() => handleDelete(item._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
