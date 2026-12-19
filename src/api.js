const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function fetchIncidents(filters = {}) {
  const params = new URLSearchParams(filters);
  const res = await fetch(`${BASE_URL}/incidents?${params.toString()}`);
  if (!res.ok) throw new Error("Failed to load incidents");
  return res.json();
}

export async function createIncident(payload) {
  const res = await fetch(`${BASE_URL}/incidents`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to create incident");
  return res.json();
}

export async function updateIncident(id, patch) {
  const res = await fetch(`${BASE_URL}/incidents/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  if (!res.ok) throw new Error("Failed to update incident");
  return res.json();
}

export async function deleteIncident(id) {
  const res = await fetch(`${BASE_URL}/incidents/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete incident");
  return res.json();
}
