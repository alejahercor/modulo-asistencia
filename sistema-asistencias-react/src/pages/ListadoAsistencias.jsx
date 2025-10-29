// src/pages/ListadoAsistencias.jsx
import { useState } from "react";
import useAsistencias from "../hooks/useAsistencias";
import Loader from "../components/Loader";
import Alert from "../components/Alert";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function ListadoAsistencias() {
  const { asistencias, loading, error } = useAsistencias();
  const [filtro, setFiltro] = useState("");
  const [fecha, setFecha] = useState("");
  const [grado, setGrado] = useState("");
  const [asignatura, setAsignatura] = useState("");
  const [estado, setEstado] = useState("");
  const [selectedAsistencia, setSelectedAsistencia] = useState(null);

  // 🔍 Filtrado
  const asistenciasFiltradas = asistencias.filter((a) => {
    const coincideTexto = a.nombre.toLowerCase().includes(filtro.toLowerCase());
    const coincideFecha = !fecha || a.fecha === fecha;
    const coincideGrado = !grado || a.grado === grado;
    const coincideAsignatura = !asignatura || a.asignatura === asignatura;
    const coincideEstado = !estado || a.estado.toLowerCase() === estado.toLowerCase();
    return coincideTexto && coincideFecha && coincideGrado && coincideAsignatura && coincideEstado;
  });

  // 📤 Exportar PDF
  const exportToPDF = () => {
    if (!asistenciasFiltradas.length) return alert("No hay registros para exportar");
    const doc = new jsPDF();
    doc.text("Reporte de Asistencias", 14, 20);
    autoTable(doc, {
      startY: 30,
      head: [["Estudiante", "Grado", "Asignatura", "Fecha", "Hora", "Estado"]],
      body: asistenciasFiltradas.map((a) => [
        a.nombre,
        a.grado,
        a.asignatura,
        a.fecha,
        a.hora,
        a.estado,
      ]),
    });
    doc.save("asistencias.pdf");
  };

  // 📄 Exportar CSV
  const exportToCSV = () => {
    if (!asistenciasFiltradas.length) return alert("No hay registros para exportar");
    const encabezados = Object.keys(asistenciasFiltradas[0]);
    const filas = asistenciasFiltradas.map((item) =>
      encabezados.map((key) => JSON.stringify(item[key] ?? "")).join(",")
    );
    const contenido = [encabezados.join(","), ...filas].join("\n");
    const blob = new Blob([contenido], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "asistencias.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 📊 Estadísticas
  const total = asistencias.length || 1;
  const totalPresente = asistencias.filter((a) => a.estado === "Presente").length;
  const totalAusente = asistencias.filter((a) => a.estado === "Ausente").length;
  const totalTardanza = asistencias.filter((a) => a.estado === "Tardanza").length;
  const totalJustificado = asistencias.filter((a) => a.estado === "Justificado").length;

  const pctPresente = Math.round((totalPresente / total) * 100);
  const pctAusente = Math.round((totalAusente / total) * 100);
  const pctTardanza = Math.round((totalTardanza / total) * 100);
  const pctJustificado = Math.round((totalJustificado / total) * 100);

  // 🧾 Acciones
  const handleView = (asistencia) => setSelectedAsistencia(asistencia);
  const handleEdit = () => alert("✏️ Función de edición en desarrollo.");
  const handleDelete = () => alert("🗑️ Función de eliminación en desarrollo.");

  return (
    <div className="container-fluid mt-4">
      <div className="d-sm-flex align-items-center justify-content-between mb-4">
        <h1 className="h3 mb-0 text-gray-800">Control de Asistencias</h1>
        <a href="/crear" className="btn btn-sm btn-primary shadow-sm">
          <i className="fas fa-plus fa-sm text-white-50"></i> Registrar Asistencia
        </a>
      </div>

      {/* FILTROS */}
      <div className="row mb-4">
        <div className="col-md-3">
          <label className="form-label">Fecha</label>
          <input
            type="date"
            className="form-control"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <label className="form-label">Grado</label>
          <select
            className="form-control"
            value={grado}
            onChange={(e) => setGrado(e.target.value)}
          >
            <option value="">Todos los grados</option>
            <option value="10°">10°</option>
            <option value="11°">11°</option>
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label">Asignatura</label>
          <select
            className="form-control"
            value={asignatura}
            onChange={(e) => setAsignatura(e.target.value)}
          >
            <option value="">Todas</option>
            <option value="Matemáticas">Matemáticas</option>
            <option value="Lenguaje">Lenguaje</option>
            <option value="Ciencias">Ciencias</option>
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label">Estado</label>
          <select
            className="form-control"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
          >
            <option value="">Todos</option>
            <option value="Presente">Presente</option>
            <option value="Ausente">Ausente</option>
            <option value="Tardanza">Tardanza</option>
            <option value="Justificado">Justificado</option>
          </select>
        </div>
      </div>

      {/* Buscador */}
      <div className="input-group mb-3 rounded-pill overflow-hidden border w-50">
        <span className="input-group-text bg-white border-0 pe-1">
          <i className="fas fa-search"></i>
        </span>
        <input
          type="search"
          className="form-control border-0"
          placeholder="Buscar estudiante..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
        />
      </div>

      {/* Tabla */}
      {loading ? (
        <Loader />
      ) : error ? (
        <Alert type="danger">{error}</Alert>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle bg-white">
            <thead className="bg-light">
              <tr>
                <th>#</th>
                <th>Estudiante</th>
                <th>Grado</th>
                <th>Asignatura</th>
                <th>Fecha</th>
                <th>Hora</th>
                <th>Estado</th>
                <th>Observaciones</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {asistenciasFiltradas.map((a, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{a.nombre}</td>
                  <td>{a.grado}</td>
                  <td>{a.asignatura}</td>
                  <td>{a.fecha}</td>
                  <td>{a.hora}</td>
                  <td>
                    <span
                      className={`badge ${
                        a.estado === "Presente"
                          ? "badge-success"
                          : a.estado === "Ausente"
                          ? "badge-danger"
                          : a.estado === "Tardanza"
                          ? "badge-warning"
                          : "badge-info"
                      }`}
                    >
                      {a.estado}
                    </span>
                  </td>
                  <td>{a.observaciones || "-"}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-info me-1"
                      data-bs-toggle="modal"
                      data-bs-target="#verAsistenciaModal"
                      onClick={() => handleView(a)}
                    >
                      <i className="fas fa-eye"></i>
                    </button>
                    <button className="btn btn-sm btn-warning me-1" onClick={handleEdit}>
                      <i className="fas fa-edit"></i>
                    </button>
                    <button className="btn btn-sm btn-danger" onClick={handleDelete}>
                      <i className="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Estadísticas */}
      <div className="row mt-4">
        <Estadistica color="success" titulo="Asistencia Total" valor={pctPresente} icon="fa-check-circle" />
        <Estadistica color="danger" titulo="Ausencias" valor={pctAusente} icon="fa-times-circle" />
        <Estadistica color="warning" titulo="Tardanzas" valor={pctTardanza} icon="fa-clock" />
        <Estadistica color="info" titulo="Justificados" valor={pctJustificado} icon="fa-file-medical" />
      </div>

      {/* Exportar */}
      <div className="mt-4 d-flex justify-content-end gap-2">
        <button className="btn btn-success" onClick={exportToCSV}>
          <i className="fas fa-file-csv me-2"></i> Exportar CSV
        </button>
        <button className="btn btn-danger" onClick={exportToPDF}>
          <i className="fas fa-file-pdf me-2"></i> Exportar PDF
        </button>
      </div>

      {/* Modal Ver Asistencia */}
      <div
        className="modal fade"
        id="verAsistenciaModal"
        tabIndex="-1"
        aria-labelledby="verAsistenciaModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="verAsistenciaModalLabel">
                <i className="fas fa-calendar-check me-2 text-gray-400"></i>
                Detalles de la Asistencia
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              {selectedAsistencia ? (
                <>
                  {/* Información del Estudiante */}
                  <Tarjeta
                    color="primary"
                    icon="fa-user-graduate"
                    titulo="Información del Estudiante"
                    contenido={[
                      ["Estudiante", selectedAsistencia.nombre],
                      ["Grado", selectedAsistencia.grado],
                      ["Asignatura", selectedAsistencia.asignatura],
                      ["Docente", "Prof. María González"],
                    ]}
                  />

                  {/* Información de la Clase */}
                  <Tarjeta
                    color="success"
                    icon="fa-calendar-alt"
                    titulo="Información de la Clase"
                    contenido={[
                      ["Fecha", selectedAsistencia.fecha],
                      ["Hora", selectedAsistencia.hora],
                      ["Estado", selectedAsistencia.estado],
                      ["Registrado por", "Admin Sistema"],
                    ]}
                  />

                  {/* Observaciones */}
                  <Tarjeta
                    color="info"
                    icon="fa-sticky-note"
                    titulo="Observaciones y Justificación"
                    contenido={[
                      ["Observaciones", selectedAsistencia.observaciones || "No hay observaciones registradas"],
                    ]}
                  />

                  {/* Historial */}
                  <Tarjeta
                    color="warning"
                    icon="fa-history"
                    titulo="Historial Reciente (Últimos 5 días)"
                    contenido={[
                      ["13/3/2024 - Matemáticas", "Presente"],
                      ["12/3/2024 - Matemáticas", "Presente"],
                      ["11/3/2024 - Matemáticas", "Tardanza"],
                      ["10/3/2024 - Matemáticas", "Presente"],
                      ["7/3/2024 - Matemáticas", "Ausente"],
                    ]}
                  />
                </>
              ) : (
                <p className="text-center text-muted">Selecciona una asistencia para ver detalles.</p>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Cerrar
              </button>
              <button className="btn btn-primary" onClick={handleEdit}>
                <i className="fas fa-edit me-2"></i> Editar Asistencia
              </button>
              <button className="btn btn-success" onClick={() => alert("🖨️ Imprimir justificante en desarrollo")}>
                <i className="fas fa-print me-2"></i> Imprimir Justificante
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 🔹 Subcomponentes auxiliares
function Estadistica({ color, titulo, valor, icon }) {
  return (
    <div className="col-md-3 mb-3">
      <div className={`card border-left-${color} shadow h-100 py-2`}>
        <div className="card-body">
          <div className="text-xs font-weight-bold text-uppercase mb-1 text-${color}">
            {titulo}
          </div>
          <div className="h5 mb-0 font-weight-bold text-gray-800">{valor}%</div>
          <i className={`fas ${icon} fa-2x text-gray-300 position-absolute end-0 me-3`}></i>
        </div>
      </div>
    </div>
  );
}

function Tarjeta({ color, icon, titulo, contenido }) {
  return (
    <div className={`card border-left-${color} shadow h-100 py-2 mb-3`}>
      <div className="card-body">
        <div className="row align-items-center">
          <div className="col-md-11">
            <div className={`text-xs font-weight-bold text-${color} text-uppercase mb-2`}>
              {titulo}
            </div>
            {contenido.map(([label, value], i) => (
              <div key={i} className="mb-1">
                <strong>{label}: </strong>
                <span className="text-gray-800">{value}</span>
              </div>
            ))}
          </div>
          <div className="col-auto">
            <i className={`fas ${icon} fa-2x text-gray-300`}></i>
          </div>
        </div>
      </div>
    </div>
  );
}
