const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api/asistencias";

export async function getAsistencias() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

export async function saveAsistencia(asistencia) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(asistencia),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  return await res.json();
}

export async function exportReportCSV() {
  const res = await fetch(`${API_URL}/export/csv`);
  if (!res.ok) throw new Error(`Export failed ${res.status}`);
  return await res.blob();
}
