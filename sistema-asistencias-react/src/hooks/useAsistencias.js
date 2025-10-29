import { useState, useEffect } from "react";

export default function useAsistencias() {
  const [asistencias, setAsistencias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Carga simulada de datos (mock)
  useEffect(() => {
    setTimeout(() => {
      try {
        setAsistencias([
          {
            id: 1,
            nombre: "Alan Brito",
            documento: "1001234567",
            fecha: "2025-03-14",
            hora: "08:00 AM",
            estado: "Presente",
          },
          {
            id: 2,
            nombre: "Zoyla Vaca",
            documento: "1009876543",
            fecha: "2025-03-15",
            hora: "08:10 AM",
            estado: "Tardanza",
          },
          {
            id: 3,
            nombre: "Luis Gómez",
            documento: "1005647382",
            fecha: "2025-03-15",
            hora: "08:00 AM",
            estado: "Ausente",
          },
          {
            id: 4,
            nombre: "Carla Mendoza",
            documento: "1005432198",
            fecha: "2025-03-16",
            hora: "09:00 AM",
            estado: "Justificado",
          },
        ]);
        setLoading(false);
      } catch (err) {
        setError("Error al cargar asistencias");
        setLoading(false);
      }
    }, 1000);
  }, []);

  // Simula registro de asistencia
  const registrarAsistencia = async (nueva) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setAsistencias((prev) => [...prev, { id: prev.length + 1, ...nueva }]);
        resolve();
      }, 800);
    });
  };

  return { asistencias, loading, error, registrarAsistencia };
}
