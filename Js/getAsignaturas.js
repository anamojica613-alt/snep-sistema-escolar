// Definimos eliminar fuera para que sea accesible desde el 'onclick' del HTML
function eliminar(id) {
    if (confirm("¿Estás seguro de eliminar esta asignatura? Se borrarán también las calificaciones asociadas.")) {
        fetch(`https://localhost:44372/api/Asignatura/${id}`, {
            method: "DELETE"
        })
        .then(response => {
            if (!response.ok) throw new Error("No se pudo eliminar la asignatura.");
            return response.json();
        })
        .then(() => {
            alert("✓ Asignatura eliminada");
            // Refrescar la tabla buscando el botón de listar
            const btn = document.getElementById("btnListar");
            if (btn) btn.click();
        })
        .catch(error => {
            console.error("Error:", error);
            alert("✗ Error: No se puede eliminar si tiene registros vinculados.");
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const tabla = document.getElementById("tablaAsignaturas");
    const btnListar = document.getElementById("btnListar");

    function cargarAsignaturas() {
        // Feedback visual de carga
        tabla.innerHTML = '<tr><td colspan="3" style="text-align:center;"><i class="fa-solid fa-spinner fa-spin"></i> Cargando materias...</td></tr>';

        fetch("https://localhost:44372/api/Asignatura")
            .then(response => {
                if (!response.ok) throw new Error("Error al conectar con la API");
                return response.json();
            })
            .then(data => {
                if (data.length === 0) {
                    tabla.innerHTML = '<tr><td colspan="3" style="text-align:center;">No hay asignaturas registradas.</td></tr>';
                    return;
                }

                // Renderizado eficiente con map y join
                const filas = data.map(a => `
                    <tr>
                        <td>${a.Id}</td>
                        <td style="font-weight:600;">${a.Nombre}</td>
                        <td>
                            <button class="btn btn-danger btn-sm" onclick="eliminar(${a.Id})" title="Eliminar materia">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `).join('');

                tabla.innerHTML = filas;
            })
            .catch(error => {
                console.error("Error:", error);
                tabla.innerHTML = '<tr><td colspan="3" style="text-align:center; color:#ff4b4b;">✗ Error al cargar los datos.</td></tr>';
            });
    }

    // Escuchador del botón
    btnListar.addEventListener("click", cargarAsignaturas);

    // Carga inicial automática
    cargarAsignaturas();
});
