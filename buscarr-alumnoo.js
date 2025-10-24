document.getElementById('formBuscarAlumno').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nombre = document.getElementById('nombre').value.trim();

  if (!nombre) {
    alert('Por favor, ingresa un nombre.');
    return;
  }

  try {
    const res = await fetch(`http://localhost:3001/api/notas/alumno/${nombre}`);
    const data = await res.json();

    if (!res.ok) {
      alert(data.message || 'No se encontró el boletín');
      return;
    }

    // Guardamos los datos para mostrar en boletin.html
    localStorage.setItem('boletinAlumno', JSON.stringify({ nombre, notas: data }));

    // Redirigimos al boletín del alumno
    window.location.href = 'boletin-alumno.html';
  } catch (err) {
    console.error(err);
    alert('Error al buscar el boletín del alumno.');
  }
});