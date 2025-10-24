// frontend/js/boletines-todos.js
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await fetch("http://localhost:3001/api/notas");
    const datos = await res.json();
    if (!res.ok) {
      alert("Error al obtener notas");
      return;
    }
    const tbody = document.querySelector("#tablaGeneral tbody");
    tbody.innerHTML = "";
    datos.forEach(n => {
      const final1 = n.nota_final ?? "-";
      const final2 = n.nota_final_cuatr ?? "-";
      const prom = (n.nota_final && n.nota_final_cuatr)
        ? (((parseFloat(n.nota_final) + parseFloat(n.nota_final_cuatr)) / 2).toFixed(2))
        : "-";
      tbody.innerHTML += `<tr>
        <td>${n.nombre_alumno}</td>
        <td>${n.materia}</td>
        <td>${final1}</td>
        <td>${final2}</td>
        <td>${prom}</td>
      </tr>`;
    });
  } catch (err) {
    console.error("Error al traer boletines:", err);
  }
});