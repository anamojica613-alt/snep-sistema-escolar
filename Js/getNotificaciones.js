// Función global para que el botón 'onclick' la encuentre
function eliminar(id) {
    if (confirm("¿Deseas eliminar esta notificación permanentemente?")) {
        fetch(`https://localhost:44372/api/Notificacion/${id}`, {
            method: "DELETE"
        })
        .then(response => {
            if (!response.ok) throw new Error("Error al eliminar");
            return response.json();
        })
        .then(() => {
            // Refrescar la tabla buscando el botón de listar y haciendo clic
            document.getElementById("btnListar").click();
        })
        .catch(error => alert("✗ Error: " + error.message));
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const tabla = document.getElementById("tablaNotificaciones");
    const btnListar = document.getElementById("btnListar");

    function cargarNotificaciones() {
        // Feedback visual de carga
        tabla.innerHTML = '<tr><td colspan="6" style="text-align:center;"><i class="fa-solid fa-spinner fa-spin"></i> Cargando...</td></tr>';

        fetch("https://localhost:44372/api/Notificacion")
            .then(response => {
                if (!response.ok) throw new Error("Error de red");
                return response.json();
            })
            .then(data => {
                if (data.length === 0) {
                    tabla.innerHTML = '<tr><td colspan="6" style="text-align:center;">No hay notificaciones.</td></tr>';
                    return;
                }

                // Pintamos la tabla de una sola vez
                const filas = data.map(n => {
                    // Formatear fecha para que no salga la hora (T00:00:00)
                    const fechaCorta = n.Fecha ? n.Fecha.split('T')[0] : "Sin fecha";
                    
                    // Clase de color para el estado de lectura
                    const badgeClass = n.Leida ? "badge-success" : "badge-warning";
                    const textoLeida = n.Leida ? "Sí" : "No";

                    return `
                        <tr>
                            <td>${n.Id}</td>
                            <td>${n.IdUsuario}</td>
                            <td>${n.Mensaje}</td>
                            <td>${fechaCorta}</td>
                            <td><span class="badge ${badgeClass}">${textoLeida}</span></td>
                            <td>
                                <button class="btn btn-danger btn-sm" onclick="eliminar(${n.Id})">
                                    <i class="fa-solid fa-trash"></i>
                                </button>
                            </td>
                        </tr>`;
                }).join('');

                tabla.innerHTML = filas;
            })
            .catch(error => {
                console.error("Error:", error);
                tabla.innerHTML = '<tr><td colspan="6" style="text-align:center; color:red;">✗ Error al conectar con el servidor.</td></tr>';
            });
    }

    btnListar.addEventListener("click", cargarNotificaciones);
    cargarNotificaciones(); // Carga inicial
});
