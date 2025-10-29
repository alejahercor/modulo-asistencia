import { useState } from "react";

export default function AsistenciaForm({ onSubmit, defaultFecha }) {
  const [usuarioId, setUsuarioId] = useState("");
  const [nombre, setNombre] = useState("");
  const [documento, setDocumento] = useState("");
  const [fecha, setFecha] = useState(defaultFecha || new Date().toISOString().slice(0, 10));
  const [hora, setHora] = useState(new Date().toLocaleTimeString().slice(0,5));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await onSubmit({ usuarioId, nombre, documento, fecha, hora });
      setUsuarioId("");
      setNombre("");
      setDocumento("");
    } catch (err) {
      setError(err.message || "Error al registrar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="mb-3">
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row g-2">
        <div className="col-md-3">
          <input value={usuarioId} onChange={(e)=>setUsuarioId(e.target.value)} required placeholder="ID usuario" className="form-control" />
        </div>
        <div className="col-md-3">
          <input value={nombre} onChange={(e)=>setNombre(e.target.value)} required placeholder="Nombre" className="form-control" />
        </div>
        <div className="col-md-2">
          <input value={documento} onChange={(e)=>setDocumento(e.target.value)} placeholder="Documento" className="form-control" />
        </div>
        <div className="col-md-2">
          <input type="date" value={fecha} onChange={(e)=>setFecha(e.target.value)} className="form-control" />
        </div>
        <div className="col-md-2 d-flex">
          <button className="btn btn-primary ms-auto" disabled={loading} type="submit">
            {loading ? "Guardando..." : "Marcar asistencia"}
          </button>
        </div>
      </div>
    </form>
  );
}
