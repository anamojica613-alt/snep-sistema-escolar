// ─── Variables globales ───────────────────────────────────────────────────────
let calificacionesOriginal = [];
let paginaActual = 1;
const REGISTROS_POR_PAGINA = 10;

// ─── Badge nota: solo número + emoji, SIN texto ───────────────────────────────
function getBadgeNota(nota) {
    if (nota >= 4.5) {
        return `<span style="background:#f39c12;color:#fff;padding:5px 14px;border-radius:20px;font-weight:bold;font-size:15px;display:inline-block;min-width:60px;text-align:center;">⭐ ${nota.toFixed(1)}</span>`;
    } else if (nota >= 3.0) {
        return `<span style="background:#1a9e5c;color:#fff;padding:5px 14px;border-radius:20px;font-weight:bold;font-size:15px;display:inline-block;min-width:60px;text-align:center;">✓ ${nota.toFixed(1)}</span>`;
    } else {
        return `<span style="background:#e63946;color:#fff;padding:5px 14px;border-radius:20px;font-weight:bold;font-size:15px;display:inline-block;min-width:60px;text-align:center;">✗ ${nota.toFixed(1)}</span>`;
    }
}

// ─── Badge asignatura ─────────────────────────────────────────────────────────
function getBadgeAsignatura(nombre) {
    return `<span style="background:#ede9fe;color:#7c3aed;padding:4px 10px;border-radius:16px;font-size:13px;font-weight:600;display:inline-block;white-space:nowrap;">📚 ${nombre}</span>`;
}

// ─── Texto docente ────────────────────────────────────────────────────────────
function getTextoDocente(nombre) {
    return `<span style="color:#475569;font-size:14px;">👤 ${nombre}</span>`;
}

// ─── Botones acción: estilo redondeado con Font Awesome (igual al btn-danger original) ──
function getBotonesAccion(id, nota, periodo) {
    return `<div style="display:flex;gap:8px;align-items:center;justify-content:center;">
        <button
            class="btn btn-sm"
            onclick="editarCalificacion(${id},${nota},${periodo})"
            title="Editar"
            style="
                background:#f39c12;
                color:#fff;
                border:none;
                padding:6px 10px;
                border-radius:8px;
                cursor:pointer;
                font-size:14px;
                line-height:1;
                display:inline-flex;
                align-items:center;
                justify-content:center;
                min-width:36px;
                height:36px;">
            <i class="fa-solid fa-pen-to-square"></i>
        </button>
        <button
            class="btn btn-danger btn-sm"
            onclick="eliminar(${id})"
            title="Eliminar"
            style="
                padding:6px 10px;
                border-radius:8px;
                font-size:14px;
                line-height:1;
                display:inline-flex;
                align-items:center;
                justify-content:center;
                min-width:36px;
                height:36px;">
            <i class="fa-solid fa-trash"></i>
        </button>
    </div>`;
}

// ─── Renderizar tabla ─────────────────────────────────────────────────────────
function renderizarTabla(datos) {
    const tabla = document.getElementById("tablaCalificaciones");
    const total = datos.length;
    const totalPaginas = Math.ceil(total / REGISTROS_POR_PAGINA);
    const inicio = (paginaActual - 1) * REGISTROS_POR_PAGINA;
    const fin = inicio + REGISTROS_POR_PAGINA;
    const paginados = datos.slice(inicio, fin);

    const contadorEl = document.getElementById("totalRegistros");
    if (contadorEl) {
        contadorEl.textContent = total === 0
            ? "Sin registros"
            : `Mostrando ${inicio + 1}–${Math.min(fin, total)} de ${total} registros`;
    }

    if (!paginados || paginados.length === 0) {
        tabla.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:20px;color:#94a3b8;">No hay calificaciones registradas.</td></tr>';
        renderizarPaginacion(0);
        return;
    }

    tabla.innerHTML = paginados.map(c => `
        <tr onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background=''">
            <td style="font-weight:600;color:#64748b;">${c.Id}</td>
            <td style="font-weight:600;color:#1e293b;">${c.NombreEstudiante || c.IdEstudiante}</td>
            <td>${getBadgeAsignatura(c.NombreAsignatura || c.IdAsignatura)}</td>
            <td>${getTextoDocente(c.NombreDocente || c.IdDocente)}</td>
            <td style="text-align:center;">${getBadgeNota(c.CalificacionNota)}</td>
            <td>
                <span style="background:#f0fdf4;color:#16a34a;padding:3px 10px;border-radius:16px;font-size:13px;font-weight:600;">
                    P${c.Periodo}
                </span>
            </td>
            <td style="text-align:center;">${getBotonesAccion(c.Id, c.CalificacionNota, c.Periodo)}</td>
        </tr>`
    ).join('');

    renderizarPaginacion(totalPaginas);
}

// ─── Paginación ───────────────────────────────────────────────────────────────
function renderizarPaginacion(totalPaginas) {
    const contenedor = document.getElementById("paginacion");
    if (!contenedor) return;
    if (totalPaginas <= 1) { contenedor.innerHTML = ''; return; }
    contenedor.innerHTML = Array.from({length: totalPaginas}, (_, i) => i + 1).map(i =>
        `<button onclick="cambiarPagina(${i})" style="background:${i===paginaActual?'#2563eb':'#e2e8f0'};color:${i===paginaActual?'#fff':'#1e293b'};border:none;padding:6px 12px;border-radius:6px;cursor:pointer;margin:0 2px;font-weight:600;">${i}</button>`
    ).join('');
}

function cambiarPagina(pagina) { paginaActual = pagina; renderizarTabla(calificacionesOriginal); }

// ─── Filtros ──────────────────────────────────────────────────────────────────
function filtrarTabla() {
    const textoEst  = (document.getElementById('filtroEstudiante')?.value || '').toLowerCase();
    const periodo   = document.getElementById('filtroPeriodo')?.value || '';
    const textoAsig = (document.getElementById('filtroAsignatura')?.value || '').toLowerCase();
    const filtradas = calificacionesOriginal.filter(c =>
        (c.NombreEstudiante || String(c.IdEstudiante)).toLowerCase().includes(textoEst) &&
        (periodo === '' || String(c.Periodo) === periodo) &&
        (c.NombreAsignatura || String(c.IdAsignatura)).toLowerCase().includes(textoAsig)
    );
    paginaActual = 1;
    renderizarTabla(filtradas);
}

// ─── Editar ───────────────────────────────────────────────────────────────────
window.editarCalificacion = function(id, notaActual, periodoActual) {
    const inputNota    = document.getElementById('calificacion');
    const inputPeriodo = document.getElementById('periodo');
    const inputId      = document.getElementById('idEdicion');
    const btnRegistrar = document.getElementById('btnRegistrar');

    if (inputNota)    inputNota.value    = notaActual;
    if (inputPeriodo) inputPeriodo.value = periodoActual;
    if (inputId)      inputId.value      = id;

    if (btnRegistrar) {
        btnRegistrar.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Actualizar';
        btnRegistrar.style.background = '#f39c12';
        btnRegistrar.dataset.modo = 'edicion';
    }

    document.querySelector('.card')?.scrollIntoView({ behavior: 'smooth' });

    const alerta = document.getElementById("alerta");
    if (alerta) {
        alerta.textContent = "✎ Modo edición activo — modifica y haz clic en Actualizar";
        alerta.className = "alert alert-success show";
        setTimeout(() => alerta.classList.remove("show"), 4000);
    }
};

// ─── Eliminar ─────────────────────────────────────────────────────────────────
window.eliminar = function(id) {
    if (!confirm("¿Estás segura de eliminar esta calificación? Esta acción no se puede deshacer.")) return;

    fetch(`https://localhost:44372/api/Calificacion/${id}`, { method: "DELETE" })
        .then(response => {
            if (!response.ok) throw new Error("Error en el servidor");
            const alerta = document.getElementById("alerta");
            if (alerta) {
                alerta.textContent = "✓ Calificación eliminada correctamente";
                alerta.className = "alert alert-success show";
                setTimeout(() => alerta.classList.remove("show"), 3000);
            }
            cargarCalificaciones();
        })
        .catch(error => {
            console.error("Error:", error);
            const alerta = document.getElementById("alerta");
            if (alerta) {
                alerta.textContent = "✗ Error: No se pudo eliminar la calificación.";
                alerta.className = "alert alert-error show";
                setTimeout(() => alerta.classList.remove("show"), 3000);
            }
        });
};

// ─── Cargar calificaciones ────────────────────────────────────────────────────
function cargarCalificaciones() {
    const tabla = document.getElementById("tablaCalificaciones");
    tabla.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:20px;"><i class="fa-solid fa-spinner fa-spin"></i> Cargando calificaciones...</td></tr>';

    fetch("https://localhost:44372/api/Calificacion")
        .then(r => { if (!r.ok) throw new Error(); return r.json(); })
        .then(data => {
            calificacionesOriginal = data || [];
            paginaActual = 1;
            renderizarTabla(calificacionesOriginal);
        })
        .catch(() => {
            tabla.innerHTML = '<tr><td colspan="7" style="text-align:center;color:red;padding:20px;">✗ Error al conectar con el servidor.</td></tr>';
        });
}

// ─── Init ─────────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
    cargarCalificaciones();
    document.getElementById("btnListar")?.addEventListener("click", cargarCalificaciones);
    document.getElementById('filtroEstudiante')?.addEventListener('input', filtrarTabla);
    document.getElementById('filtroPeriodo')?.addEventListener('change', filtrarTabla);
    document.getElementById('filtroAsignatura')?.addEventListener('input', filtrarTabla);
});