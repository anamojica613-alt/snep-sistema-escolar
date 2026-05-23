// Función global para que el botón 'onclick' la reconozca
function eliminar(id) {
    if (confirm("¿Estás seguro de eliminar a este estudiante? Se perderán sus calificaciones e inasistencias asociadas.")) {
        fetch(`https://localhost:44372/api/Estudiante/${id}`, {
            method: "DELETE"
        })
        .then(response => {
            if (!response.ok) throw new Error("No se pudo eliminar el estudiante.");
            return response.json();
        })
        .then(() => {
            // Refrescar la tabla buscando el botón de listar
            const btn = document.getElementById("btnListar");
            if (btn) btn.click();
        })
        .catch(error => {
            console.error("Error:", error);
            alert("✗ Error: No se pudo eliminar. Verifique la conexión.");
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const tabla = document.getElementById("tablaEstudiantes");
    const btnListar = document.getElementById("btnListar");

    function cargarEstudiantes() {
        // Feedback visual de carga
        tabla.innerHTML = '<tr><td colspan="6" style="text-align:center;"><i class="fa-solid fa-spinner fa-spin"></i> Cargando lista de estudiantes...</td></tr>';

        fetch("https://localhost:44372/api/Estudiante")
            .then(response => {
                if (!response.ok) throw new Error("Error al obtener datos");
                return response.json();
            })
            .then(data => {
                if (data.length === 0) {
                    tabla.innerHTML = '<tr><td colspan="6" style="text-align:center;">No hay estudiantes registrados.</td></tr>';
                    return;
                }

                // Construcción eficiente de filas
                const filas = data.map(e => `
                    <tr>
                        <td>${e.Id}</td>
                        <td><strong>${e.Nombre}</strong></td>
                        <td><span class="badge badge-info">${e.Grado}</span></td>
                        <td>${e.IdPadre}</td>
                        <td>${e.IdInstitucion}</td>
                        <td>
                            <button class="btn btn-danger btn-sm" onclick="eliminar(${e.Id})" title="Eliminar Estudiante">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `).join('');

                tabla.innerHTML = filas;
            })
            .catch(error => {
                console.error("Error:", error);
                tabla.innerHTML = '<tr><td colspan="6" style="text-align:center; color:red;">✗ Error al conectar con el servidor.</td></tr>';
            });
    }

    // Evento del botón "Ver todos"
    btnListar.addEventListener("click", cargarEstudiantes);

    // Carga automática al entrar
    cargarEstudiantes();
});
