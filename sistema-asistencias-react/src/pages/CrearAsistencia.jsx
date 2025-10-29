import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function CrearAsistencia() {
  const [estado, setEstado] = useState("Presente");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [estudiante, setEstudiante] = useState("");
  const [asignatura, setAsignatura] = useState("");
  const [observaciones, setObservaciones] = useState("");
  const [archivo, setArchivo] = useState(null);
  const [notificar, setNotificar] = useState(false);
  const [asistencias, setAsistencias] = useState([]); // registros locales
  const [filtro, setFiltro] = useState("");

  const estudiantes = ["Alan Brito", "Zoyla Vaca", "Carla Mendoza", "Luis Gómez"];
  const asignaturas = ["Matemáticas", "Lenguaje", "Ciencias", "Historia"];

  // Fecha/hora automática
  useEffect(() => {
    const now = new Date();
    const opcionesFecha = { day: "2-digit", month: "2-digit", year: "numeric" };
    const opcionesHora = { hour: "2-digit", minute: "2-digit", hour12: true };
    setFecha(now.toLocaleDateString("es-CO", opcionesFecha));
    setHora(now.toLocaleTimeString("es-CO", opcionesHora));
  }, []);

  const handleArchivo = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!["application/pdf", "image/jpeg", "image/png"].includes(file.type)) {
        alert("⚠️ Solo se permiten archivos PDF, JPG o PNG.");
        e.target.value = null;
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("⚠️ El archivo no debe superar los 5 MB.");
        e.target.value = null;
        return;
      }
      setArchivo(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!estudiante || !asignatura) {
      alert("⚠️ Selecciona el estudiante y la asignatura.");
      return;
    }

    const nueva = {
      id: Date.now(),
      estudiante,
      asignatura,
      fecha,
      hora,
      estado,
      observaciones,
    };

    setAsistencias((prev) => [nueva, ...prev]);
    alert(`✅ Asistencia registrada para ${estudiante} (${estado}).`);
    setEstudiante("");
    setAsignatura("");
    setObservaciones("");
    setArchivo(null);
  };

  // Exportar CSV
  const exportToCSV = (data, filename = "asistencias.csv") => {
    if (!data.length) {
      alert("No hay registros para exportar");
      return;
    }
    const encabezados = Object.keys(data[0]);
    const filas = data.map((item) =>
      encabezados.map((key) => JSON.stringify(item[key] ?? "")).join(",")
    );
    const contenido = [encabezados.join(","), ...filas].join("\n");
    const blob = new Blob([contenido], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Exportar PDF con diseño profesional
  const exportToPDF = () => {
    if (!asistencias.length) {
      alert("No hay registros para exportar");
      return;
    }

    const doc = new jsPDF("p", "mm", "a4");
    doc.setFontSize(18);
    doc.text("Reporte de Asistencias", 14, 20);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Generado el: ${new Date().toLocaleString()}`, 14, 28);

    const columnas = ["Estudiante", "Asignatura", "Fecha", "Hora", "Estado"];
    const filas = asistencias.map((a) => [
      a.estudiante,
      a.asignatura,
      a.fecha,
      a.hora,
      a.estado,
    ]);

    autoTable(doc, {
      startY: 35,
      head: [columnas],
      body: filas,
      styles: { fontSize: 10, cellPadding: 3 },
      headStyles: { fillColor: [41, 128, 185] },
      alternateRowStyles: { fillColor: [245, 245, 245] },
    });

    const pageHeight = doc.internal.pageSize.height;
    doc.setFontSize(9);
    doc.text("Sistema de Asistencias - Generado automáticamente", 14, pageHeight - 10);
    doc.save("reporte_asistencias.pdf");
  };

  const colorEstado = {
    Presente: "success",
    Ausente: "danger",
    Tardanza: "warning",
    Justificado: "info",
  };

  // Filtrar asistencias registradas localmente
  const asistenciasFiltradas = asistencias.filter(
    (a) =>
      a.estudiante.toLowerCase().includes(filtro.toLowerCase()) ||
      a.asignatura.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div className="container-fluid py-4">
      {/* Encabezado */}
      <div className="d-sm-flex align-items-center justify-content-between mb-4">
        <h1 className="h3 mb-0 text-gray-800">Registrar Asistencia</h1>
        <Link
          to="/"
          className="d-none d-sm-inline-block btn btn-sm btn-secondary shadow-sm"
        >
          <i className="fas fa-arrow-left fa-sm text-white-50"></i> Volver al Listado
        </Link>
      </div>

      <div className="row">
        {/* Columna izquierda */}
        <div className="col-lg-8">
          <div className="card shadow mb-4">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">
                Detalles de la Asistencia
              </h6>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                {/* Estudiante / Asignatura */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Estudiante</label>
                    <select
                      className="form-select"
                      value={estudiante}
                      onChange={(e) => setEstudiante(e.target.value)}
                    >
                      <option value="">Seleccionar Estudiante</option>
                      {estudiantes.map((est, i) => (
                        <option key={i} value={est}>
                          {est}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Asignatura</label>
                    <select
                      className="form-select"
                      value={asignatura}
                      onChange={(e) => setAsignatura(e.target.value)}
                    >
                      <option value="">Seleccionar Asignatura</option>
                      {asignaturas.map((asig, i) => (
                        <option key={i} value={asig}>
                          {asig}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Fecha / Hora */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Fecha</label>
                    <input type="text" className="form-control" value={fecha} readOnly />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Hora</label>
                    <input type="text" className="form-control" value={hora} readOnly />
                  </div>
                </div>

                {/* Estado */}
                <div className="card mb-3">
                  <div className="card-header fw-bold">Estado de Asistencia</div>
                  <div className="card-body d-flex flex-wrap gap-3">
                    {["Presente", "Ausente", "Tardanza", "Justificado"].map((op) => (
                      <button
                        type="button"
                        key={op}
                        className={`btn btn-${
                          colorEstado[op]
                        } px-4 py-2 fw-semibold ${
                          estado === op ? "" : "opacity-75"
                        }`}
                        onClick={() => setEstado(op)}
                      >
                        {estado === op && <i className="fas fa-check-circle me-2"></i>}
                        {op}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Observaciones / Archivo / Notificar */}
                <div className="card mb-3">
                  <div className="card-header fw-bold">Información Adicional</div>
                  <div className="card-body">
                    <textarea
                      className="form-control mb-3"
                      rows="3"
                      placeholder="Observaciones..."
                      value={observaciones}
                      onChange={(e) => setObservaciones(e.target.value)}
                    />
                    <input type="file" className="form-control mb-3" onChange={handleArchivo} />
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="notificar"
                        checked={notificar}
                        onChange={(e) => setNotificar(e.target.checked)}
                      />
                      <label className="form-check-label" htmlFor="notificar">
                        Notificar a la familia
                      </label>
                    </div>
                    {notificar && (
                      <div className="alert alert-info mt-3 py-2">
                        <i className="fas fa-info-circle me-1"></i> Se enviará una notificación al
                        acudiente.
                      </div>
                    )}
                  </div>
                </div>

                <div className="d-flex justify-content-end">
                  <button type="reset" className="btn btn-secondary me-2">
                    Limpiar
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Guardar Asistencia
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Tabla de asistencias registradas */}
          {asistencias.length > 0 && (
            <div className="card shadow mb-4">
              <div className="card-header fw-bold d-flex justify-content-between">
                <span>Registros recientes</span>
                <div>
                  <button
                    className="btn btn-success btn-sm me-2"
                    onClick={() => exportToCSV(asistenciasFiltradas)}
                  >
                    📊 CSV
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={exportToPDF}>
                    🧾 PDF
                  </button>
                </div>
              </div>
              <div className="card-body">
                <input
                  type="text"
                  placeholder="Buscar por estudiante o asignatura..."
                  className="form-control mb-3"
                  value={filtro}
                  onChange={(e) => setFiltro(e.target.value)}
                />
                <div className="table-responsive">
                  <table className="table table-striped table-bordered">
                    <thead>
                      <tr>
                        <th>Estudiante</th>
                        <th>Asignatura</th>
                        <th>Fecha</th>
                        <th>Hora</th>
                        <th>Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {asistenciasFiltradas.map((a) => (
                        <tr key={a.id}>
                          <td>{a.estudiante}</td>
                          <td>{a.asignatura}</td>
                          <td>{a.fecha}</td>
                          <td>{a.hora}</td>
                          <td>{a.estado}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Panel lateral */}
        <div className="col-lg-4">
          <div className="card shadow mb-4">
            <div className="card-header fw-bold">Estadísticas del Estudiante</div>
            <div className="card-body text-center text-muted">
              {estudiante ? (
                <>
                  <p>
                    <strong>{estudiante}</strong> tiene un 92% de asistencia.
                  </p>
                  <div className="progress mb-3">
                    <div className="progress-bar bg-success" role="progressbar" style={{ width: "92%" }}></div>
                  </div>
                  <div className="text-start small text-gray-600">
                    <p>📅 <strong>Última asistencia:</strong> 14/03/2024</p>
                    <p>❌ <strong>Ausencias:</strong> 2</p>
                    <p>⏰ <strong>Tardanzas:</strong> 3</p>
                    <p>📘 <strong>Justificados:</strong> 1</p>
                  </div>
                </>
              ) : (
                "Selecciona un estudiante para ver sus estadísticas"
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="text-center text-muted small mt-4">
        © Sistema Educativo 2024
      </div>
    </div>
  );
}
