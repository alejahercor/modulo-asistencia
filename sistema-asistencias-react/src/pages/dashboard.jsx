// src/pages/dashboard.jsx
import React from "react";

export default function Dashboard() {
  return (
    <div className="container mt-4 text-center">
      <h1 className="h3 mb-4 text-gray-800">👋 Bienvenidos al Sistema de Asistencias</h1>

      <img
        src="/img/BA.jpg" // 👈 aquí va tu nombre de archivo exacto
        alt="Bienvenida"
        className="img-fluid"
        style={{
          maxWidth: "600px",
          borderRadius: "15px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        }}
      />

      <p className="mt-3 text-muted">
        Administra, registra y analiza las asistencias de tus estudiantes de forma rápida y visual.
      </p>
    </div>
  );
}
