document.getElementById('formRegistroEstudiante').addEventListener('submit', async (e) => {
  e.preventDefault();

  const datos = {
    nombre: document.getElementById('nombre').value,
    correo: document.getElementById('correo').value,
    contrasena: document.getElementById('contrasena').value,
  };

  try {
    const res = await fetch('http://localhost:3001/api/auth/registro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    });

    const json = await res.json();
    document.getElementById('mensaje').textContent = json.message || "Registro exitoso";

    if (res.ok) {
      setTimeout(() => {
        window.location.href = "login-estudiante.html";
      }, 1500);
    }
  } catch (err) {
    console.error("Error al registrar estudiante:", err);
    document.getElementById('mensaje').textContent = "Ocurrió un error al registrarse.";
  }
});