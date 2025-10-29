import { formatDateTime } from "../utils/formatDate";


export default function AsistenciaTable({ asistencias = [] }) {
  if (!asistencias.length) return <p>No hay registros de asistencia</p>;

  return (
    <div className="table-responsive">
      <table className="table table-striped table-sm">
        <thead>
          <tr>
            <th>Usuario</th>
            <th>Documento</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {asistencias.map((a) => (
            <tr key={a.id ?? `${a.usuarioId}-${a.fecha}-${a.hora}`}>
              <td>{a.nombre}</td>
              <td>{a.documento}</td>
              <td>{a.fecha}</td>
              <td>{a.hora ?? formatDateTime(a.createdAt)}</td>
              <td>{a.estado ?? "Presente"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
