/**
 * Obtiene el usuario autenticado desde localStorage.
 */
export function getCurrentUser() {
  try {
    const user = localStorage.getItem("usuario");
    return user ? JSON.parse(user) : null;
  } catch (err) {
    console.error("Error leyendo usuario:", err);
    return null;
  }
}

/**
 * Guarda el usuario autenticado.
 */
export function setCurrentUser(user) {
  try {
    localStorage.setItem("usuario", JSON.stringify(user));
  } catch (err) {
    console.error("Error guardando usuario:", err);
  }
}

/**
 * Cierra la sesión del usuario actual.
 */
export function logout() {
  try {
    localStorage.removeItem("usuario");
    window.location.href = "/login";
  } catch (err) {
    console.error("Error cerrando sesión:", err);
  }
}

