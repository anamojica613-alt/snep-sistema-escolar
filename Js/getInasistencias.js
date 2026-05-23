// Función global para eliminar desde el botón de la tabla
function eliminar(id) {
    if (confirm("¿Seguro que deseas eliminar este registro de inasistencia?")) {
        fetch(`https://localhost:44372/api/Inasistencia/${id}`, {
            method: "DELETE"
        })
        .then(response => {
            if (!response.ok) throw new Error("No se pudo eliminar el registro.");
            return response.json();
        })
        .then(() => {
            const btn = document.getElementById("btnListar");
            if (btn) btn.click();
        })
        .catch(error => {
            console.error("Error:", error);
            alert("✗ Error al intentar eliminar: " + error.message);
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const tabla = document.getElementById("tablaInasistencias");
    const btnListar = document.getElementById("btnListar");

    // Mapa de íconos por motivo
    const motivoIconos = {
        medico:     "🏥",
        personal:   "👤",
        calamidad:  "🏠",
        academico:  "📚",
        laboral:    "💼",
        transporte: "🚌",
        otro:       "📝",
        "":         ""
    };

    const motivoLabels = {
        medico:     "Médico",
        personal:   "Personal",
        calamidad:  "Calamidad doméstica",
        academico:  "Académico",
        laboral:    "Laboral",
        transporte: "Transporte",
        otro:       "Otro",
        "":         "—"
    };

    function cargarInasistencias() {
        tabla.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center; padding:20px;">
                    <i class="fa-solid fa-spinner fa-spin"></i> Cargando inasistencias...
                </td>
            </tr>`;

        fetch("https://localhost:44372/api/Inasistencia")
            .then(response => {
                if (!response.ok) throw new Error("Error al conectar con la API");
                return response.json();
            })
            .then(data => {
                if (!data || data.length === 0) {
                    tabla.innerHTML = `
                        <tr>
                            <td colspan="7" style="text-align:center; padding:20px; color:#aaa;">
                                No hay inasistencias registradas.
                            </td>
                        </tr>`;
                    return;
                }

                const filas = data.map(i => {
                    const fechaLimpia = i.Fecha ? i.Fecha.split('T')[0] : "N/A";

                    // Badge Justificada
                    const badgeJustificada = i.Justificada
                        ? `<span style="background:#16a34a;color:#fff;padding:3px 10px;border-radius:20px;font-size:13px;font-weight:600;">✔ Sí</span>`
                        : `<span style="background:#dc2626;color:#fff;padding:3px 10px;border-radius:20px;font-size:13px;font-weight:600;">✖ No</span>`;

                    // Badge Aprobada
                    let badgeAprobada = `<span style="background:#94a3b8;color:#fff;padding:3px 10px;border-radius:20px;font-size:13px;font-weight:600;">— N/A</span>`;
                    if (i.Justificada) {
                        badgeAprobada = i.Aprobada === true
                            ? `<span style="background:#2563eb;color:#fff;padding:3px 10px;border-radius:20px;font-size:13px;font-weight:600;">✔ Aprobada</span>`
                            : i.Aprobada === false
                                ? `<span style="background:#ea580c;color:#fff;padding:3px 10px;border-radius:20px;font-size:13px;font-weight:600;">✖ Rechazada</span>`
                                : `<span style="background:#ca8a04;color:#fff;padding:3px 10px;border-radius:20px;font-size:13px;font-weight:600;">⏳ Pendiente</span>`;
                    }

                    // Motivo con ícono
                    const motivo = i.Motivo || "";
                    const icono = motivoIconos[motivo] || "📝";
                    const label = motivoLabels[motivo] || (motivo || "—");
                    const subMotivo = i.SubMotivo ? `<br><small style="color:#64748b;">${i.SubMotivo}</small>` : "";
                    const motivoCell = motivo
                        ? `${icono} ${label}${subMotivo}`
                        : `<span style="color:#aaa;">—</span>`;

                    // Ícono de soporte adjunto
                    const soporteCell = i.ArchivoNombre
                        ? `<span title="${i.ArchivoNombre}" style="color:#3b82f6; cursor:pointer;">📎 ${i.ArchivoNombre.length > 15 ? i.ArchivoNombre.substring(0,15) + '...' : i.ArchivoNombre}</span>`
                        : `<span style="color:#aaa;">—</span>`;

                    return `
                        <tr>
                            <td style="font-weight:600;">${i.Id}</td>
                            <td>${i.IdEstudiante}</td>
                            <td>${fechaLimpia}</td>
                            <td>${badgeJustificada}</td>
                            <td>${motivoCell}</td>
                            <td>${badgeAprobada}</td>
                            <td>
                                ${soporteCell}
                                <button class="btn btn-danger btn-sm" onclick="eliminar(${i.Id})" title="Eliminar registro" style="margin-left:6px;">
                                    <i class="fa-solid fa-trash"></i>
                                </button>
                            </td>
                        </tr>`;
                }).join('');

                tabla.innerHTML = filas;
            })
            .catch(error => {
                console.error("Error:", error);
                tabla.innerHTML = `
                    <tr>
                        <td colspan="7" style="text-align:center; color:#ff4b4b; padding:20px;">
                            ✗ Error al cargar los datos.
                        </td>
                    </tr>`;
            });
    }

    btnListar.addEventListener("click", cargarInasistencias);
    cargarInasistencias();
});