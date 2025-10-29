import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const usuarios = [
    { user: "admin", pass: "12345", rol: "Administrador" },
    { user: "docente", pass: "12345", rol: "Docente" },
    { user: "estudiante", pass: "12345", rol: "Estudiante" },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    const usuario = usuarios.find(
      (u) => u.user === username && u.pass === password
    );

    if (usuario) {
      localStorage.setItem("usuario", JSON.stringify(usuario));
      navigate("/"); // Redirige al Dashboard
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  };

  return (
    <div className="login-container d-flex align-items-center justify-content-center bg-light vh-100">
      <div className="card shadow p-4" style={{ width: "350px" }}>
        <h3 className="text-center mb-3">🔐 Iniciar Sesión</h3>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-group mb-3">
            <label>Usuario</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ingrese su usuario"
              required
            />
          </div>
          <div className="form-group mb-3">
            <label>Contraseña</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingrese su contraseña"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Ingresar
          </button>
        </form>

        <div className="text-center mt-3 small text-muted">
          Usuarios válidos: admin, docente, estudiante (clave: 12345)
        </div>
      </div>
    </div>
  );
}
