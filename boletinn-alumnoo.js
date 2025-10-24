document.addEventListener('DOMContentLoaded', () => {
  const datos = JSON.parse(localStorage.getItem('boletinnAlumnoo'));
  if (!datos) {
    document.getElementById('tituloBoletin').textContent = "No se encontró información del alumno.";
    return;
  }

  document.getElementById('tituloBoletin').textContent = `Boletín de ${datos.nombre}`;

  const tbody = document.querySelector('#tablaBoletin tbody');
  datos.notas.forEach(nota => {
    const fila = `
      <tr>
        <td>${nota.materia}</td>
        <td>${nota.nota1 || '-'}</td>
        <td>${nota.nota2 || '-'}</td>
        <td>${nota.nota_final || '-'}</td>
      </tr>
    `;
    tbody.insertAdjacentHTML('beforeend', fila);
  });
});