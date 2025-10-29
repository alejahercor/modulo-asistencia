// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";

// Páginas
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import ListadoAsistencias from "./pages/ListadoAsistencias";
import CrearAsistencia from "./pages/CrearAsistencia";

// Componentes comunes
import Sidebar from "./components/sidebar";
import Topbar from "./components/topbar";
import Footer from "./components/footer";

// Rutas privadas
import PrivateRoute from "./routers/PrivateRoute";

/**
 * Estructura principal de la aplicación
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Página pública: Login */}
        <Route path="/login" element={<Login />} />

        {/* Rutas privadas protegidas por PrivateRoute */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <MainLayout />
            </PrivateRoute>
          }
        >
          {/* Rutas hijas dentro del Layout */}
          <Route index element={<Dashboard />} />
          <Route path="asistencias" element={<ListadoAsistencias />} />
          <Route path="crear" element={<CrearAsistencia />} />

          {/* Redirección si la ruta no existe */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

/**
 * Layout principal con Sidebar, Topbar, y Footer.
 * El <Outlet /> representa las páginas hijas (Dashboard, Asistencias, etc).
 */
function MainLayout() {
  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* Barra lateral izquierda */}
      <Sidebar />

      {/* Contenedor principal */}
      <div className="flex-grow-1 d-flex flex-column">
        {/* Barra superior */}
        <Topbar />

        {/* Contenido principal dinámico */}
        <main className="flex-grow-1 p-3 bg-light">
          <Outlet />
        </main>

        {/* Pie de página */}
        <Footer />
      </div>
    </div>
  );
}
