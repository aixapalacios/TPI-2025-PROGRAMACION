function mostrarSeccion(tipo) {
  document.getElementById('seccion-usuarios').style.display = 'none';
  document.getElementById('seccion-notas').style.display = 'none';

  if (tipo === 'usuarios') {
    document.getElementById('seccion-usuarios').style.display = 'block';
  } else if (tipo === 'notas') {
    document.getElementById('seccion-notas').style.display = 'block';
  }
}

function simularCarga() {
  alert("✅ Nota guardada correctamente (simulación).");
}

function cerrarSesion() {
  alert("👋 Cerraste sesión correctamente.");
  window.location.href = "login-admin.html";
}