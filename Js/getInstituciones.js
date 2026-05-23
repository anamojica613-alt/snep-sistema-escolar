// Definimos eliminar en el ámbito global para que el 'onclick' lo encuentre
function eliminar(id) {
    if (confirm("¿Estás seguro de eliminar esta institución? Esto podría afectar a los usuarios y estudiantes asociados.")) {
        fetch(`https://localhost:44372/api/Institucion/${id}`, {
            method: "DELETE"
        })
        .then(response => {
            if (!response.ok) throw new Error("No se pudo eliminar la institución.");
            return response.json();
        })
        .then(() => {
            alert("✓ Institución eliminada correctamente");
            // Refrescar la tabla simulando un clic en el botón listar
            document.getElementById("btnListar").click();
        })
        .catch(error => {
            console.error("Error:", error);
            alert("✗ Error: No se puede eliminar si tiene usuarios o estudiantes vinculados.");
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const tabla = document.getElementById("tablaInstituciones");
    const btnListar = document.getElementById("btnListar");

    function cargarInstituciones() {
        // Indicador de carga
        tabla.innerHTML = '<tr><td colspan="6" style="text-align:center;"><i class="fa-solid fa-spinner fa-spin"></i> Cargando...</td></tr>';

        fetch("https://localhost:44372/api/Institucion")
            .then(response => {
                if (!response.ok) throw new Error("Error al obtener instituciones");
                return response.json();
            })
            .then(data => {
                if (data.length === 0) {
                    tabla.innerHTML = '<tr><td colspan="6" style="text-align:center;">No hay instituciones registradas.</td></tr>';
                    return;
                }

                // Construcción eficiente de la tabla
                const filas = data.map(i => `
                    <tr>
                        <td>${i.Id}</td>
                        <td>${i.Nombre}</td>
                        <td>${i.Direccion}</td>
                        <td>${i.Telefono}</td>
                        <td>${i.Email}</td>
                        <td>
                            <button class="btn btn-danger btn-sm" onclick="eliminar(${i.Id})" title="Eliminar">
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

    btnListar.addEventListener("click", cargarInstituciones);
    cargarInstituciones(); // Carga automática al abrir
});
