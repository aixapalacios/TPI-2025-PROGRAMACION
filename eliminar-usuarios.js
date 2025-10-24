document.getElementById('formEliminarUsuario').addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = document.getElementById('id_usuario').value;

  if (!confirm('¿Estás seguro de eliminar este usuario?')) return;

  try {
    const respuesta = await fetch('http://localhost:3001/api/usuarios/${id}', {
      method: 'DELETE'
    });

    const resultado = await respuesta.json();
    alert(resultado.message || '✅ Usuario eliminado correctamente');
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    alert('❌ Ocurrió un error al eliminar el usuario');
  }
});

