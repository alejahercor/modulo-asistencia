// src/components/sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { FaTachometerAlt, FaListAlt, FaPlusCircle, FaSignOutAlt } from "react-icons/fa";
import { logout } from "../utils/auth";

export default function Sidebar() {
  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  return (
    <div
      className="d-flex flex-column bg-primary text-white p-3"
      style={{ width: "240px", minHeight: "100vh" }}
    >
      {/* Logo */}
      <h4 className="fw-bold text-center mb-4">🎓 Asistencias</h4>

      {/* Navegación */}
      <nav className="flex-grow-1">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `d-flex align-items-center mb-3 p-2 rounded ${
              isActive ? "bg-light text-primary fw-bold" : "text-white"
            }`
          }
        >
          <FaTachometerAlt className="me-2" /> Dashboard
        </NavLink>

        <NavLink
          to="/asistencias"
          className={({ isActive }) =>
            `d-flex align-items-center mb-3 p-2 rounded ${
              isActive ? "bg-light text-primary fw-bold" : "text-white"
            }`
          }
        >
          <FaListAlt className="me-2" /> Listado de Asistencias
        </NavLink>

        <NavLink
          to="/crear"
          className={({ isActive }) =>
            `d-flex align-items-center mb-3 p-2 rounded ${
              isActive ? "bg-light text-primary fw-bold" : "text-white"
            }`
          }
        >
          <FaPlusCircle className="me-2" /> Registrar Asistencia
        </NavLink>
      </nav>

      {/* Cerrar sesión */}
      <button
        onClick={handleLogout}
        className="btn btn-outline-light d-flex align-items-center justify-content-center mt-auto"
      >
        <FaSignOutAlt className="me-2" />
        Cerrar sesión
      </button>
    </div>
  );
}
