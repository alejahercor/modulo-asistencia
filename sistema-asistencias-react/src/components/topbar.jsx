import React from "react";
import { getCurrentUser, logout } from "../utils/auth";

export default function Topbar() {
  const usuario = getCurrentUser();

  return (
    <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow px-3">
      <h5 className="m-0 text-primary">📚 Sistema Educativo</h5>

      <ul className="navbar-nav ms-auto">
        {usuario && (
          <li className="nav-item dropdown no-arrow">
            <span className="me-3 text-dark fw-semibold">
              👋 Bienvenido, {usuario.nombre} ({usuario.rol})
            </span>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={logout}
            >
              <i className="fas fa-sign-out-alt me-1"></i> Cerrar sesión
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}
