import { useState } from "react";

const INITIAL = {
  serviceName: "",
  title: "",
  severity: "SEV-3",
  status: "OPEN",
  owner: "On-Call SRE",
  notes: "",
};

export function IncidentForm({ onCreated }) {
  const [form, setForm] = useState(INITIAL);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.serviceName.trim() || !form.title.trim()) return;
    setSubmitting(true);
    try {
      await onCreated(form);
      setForm(INITIAL);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 8, marginBottom: 20 }}>
      <input
        placeholder="Service (e.g. auth-api)"
        value={form.serviceName}
        onChange={(e) => setForm({ ...form, serviceName: e.target.value })}
        required
      />
      <input
        placeholder="Incident summary"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />
      <div style={{ display: "flex", gap: 8 }}>
        <select value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value })}>
          <option>SEV-1</option>
          <option>SEV-2</option>
          <option>SEV-3</option>
          <option>SEV-4</option>
        </select>
        <input
          placeholder="Owner"
          value={form.owner}
          onChange={(e) => setForm({ ...form, owner: e.target.value })}
        />
        <button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : "Log Incident"}
        </button>
      </div>
    </form>
  );
}
