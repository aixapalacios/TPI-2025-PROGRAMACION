document.getElementById('formModificarUsuario').addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = document.getElementById('id_usuario').value;
  const datos = {
    nombre: document.getElementById('nombre').value,
    correo: document.getElementById('correo').value,
    contrasena: document.getElementById('contrasena').value,
    rol: document.getElementById('rol').value
  };

  try {
    const respuesta = await fetch('http://localhost:3001/api/usuarios/${id}', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });

    const resultado = await respuesta.json();
    alert(resultado.message || '✅ Usuario modificado correctamente');
  } catch (error) {
    console.error('Error al modificar usuario:', error);
    alert('❌ Ocurrió un error al modificar el usuario');
  }
});