function cargarUsuarios() {

    const tbody = document.getElementById("tablaUsuarios");

    if (window.showLoader) window.showLoader();

    tbody.innerHTML = `
        <tr>
            <td colspan="6" style="text-align:center; padding:20px; color:#aaa;">
                <i class="fa-solid fa-spinner fa-spin"></i> Cargando usuarios...
            </td>
        </tr>`;

    fetch("https://localhost:44372/api/Usuario")
        .then(response => {
            if (!response.ok) throw new Error("Error al obtener datos");
            return response.json();
        })
        .then(data => {

            if (!data || data.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="6" style="text-align:center; color:#aaa; padding:30px;">
                            <i class="fa-solid fa-inbox" style="font-size:2rem; display:block; margin-bottom:8px;"></i>
                            No hay usuarios registrados
                        </td>
                    </tr>`;
                return;
            }

            // Badge de color según tipo de usuario
            function getBadgeTipo(tipo) {
                const colores = {
                    docente: 'background:#dbeafe; color:#1d4ed8;',
                    padre:   'background:#fce7f3; color:#be185d;',
                    admin:   'background:#dcfce7; color:#15803d;'
                };
                const estilo = colores[tipo.toLowerCase()] || 'background:#f1f5f9; color:#475569;';
                return `<span style="${estilo} padding:3px 10px; border-radius:20px; font-size:13px; font-weight:600;">${tipo}</span>`;
            }

            tbody.innerHTML = data.map(u => `
                <tr>
                    <td style="font-weight:600;">${u.Id}</td>
                    <td><strong>${u.Nombre}</strong></td>
                    <td>${getBadgeTipo(u.Tipo)}</td>
                    <td>${u.Email}</td>
                    <td>${u.IdInstitucion}</td>
                    <td>
                        <button class="btn btn-danger btn-sm" onclick="eliminar(${u.Id})" title="Eliminar usuario">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `).join('');

        })
        .catch(error => {
            console.error(error);
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align:center; color:#ff4b4b; padding:20px;">
                        ✗ Error al conectar con el servidor
                    </td>
                </tr>`;
        })
        .finally(() => {
            if (window.hideLoader) window.hideLoader();
        });
}

// Cargar automáticamente al entrar + botón "Ver todos"
document.addEventListener("DOMContentLoaded", () => {
    cargarUsuarios();
    const btnListar = document.getElementById("btnListar");
    if (btnListar) btnListar.addEventListener("click", cargarUsuarios);
});