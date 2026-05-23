document.addEventListener("DOMContentLoaded", () => {

    const btnRegistrar = document.getElementById("btnRegistrar");
    const alerta = document.getElementById("alerta");

    // ─── Cargar dropdowns ────────────────────────────────────────────────────
    async function cargarDropdowns() {
        try {
            const resEst = await fetch("https://localhost:44372/api/Estudiante");
            if (resEst.ok) {
                const estudiantes = await resEst.json();
                const selectEst = document.getElementById("selectEstudiante");
                if (selectEst) {
                    selectEst.innerHTML = '<option value="">— Seleccionar estudiante —</option>';
                    estudiantes.forEach(e => {
                        // ✅ Usa e.Id (campo estándar del modelo)
                        const id = e.Id || e.IdEstudiante;
                        const nombre = e.Nombre || e.NombreCompleto;
                        selectEst.innerHTML += `<option value="${id}">${nombre}</option>`;
                    });
                }
            }
        } catch (err) {
            console.warn("Error cargando estudiantes:", err);
        }

        try {
            const resAsig = await fetch("https://localhost:44372/api/Asignatura");
            if (resAsig.ok) {
                const asignaturas = await resAsig.json();
                const selectAsig = document.getElementById("selectAsignatura");
                if (selectAsig) {
                    selectAsig.innerHTML = '<option value="">— Seleccionar asignatura —</option>';
                    asignaturas.forEach(a => {
                        // ✅ Usa a.Id (campo estándar del modelo)
                        const id = a.Id || a.IdAsignatura;
                        selectAsig.innerHTML += `<option value="${id}">${a.Nombre}</option>`;
                    });
                }
            }
        } catch (err) {
            console.warn("Error cargando asignaturas:", err);
        }

        try {
            const resDoc = await fetch("https://localhost:44372/api/Usuario");
            if (resDoc.ok) {
                const usuarios = await resDoc.json();
                const selectDoc = document.getElementById("selectDocente");
                if (selectDoc) {
                    selectDoc.innerHTML = '<option value="">— Seleccionar docente —</option>';
                    usuarios
                        .filter(u => u.Tipo === "docente")
                        .forEach(d => {
                            // ✅ Usa d.Id (campo estándar del modelo)
                            const id = d.Id || d.IdUsuario;
                            selectDoc.innerHTML += `<option value="${id}">${d.Nombre}</option>`;
                        });
                }
            }
        } catch (err) {
            console.warn("Error cargando docentes:", err);
        }
    }

    cargarDropdowns();

    // ─── Obtener valores del formulario ──────────────────────────────────────
    function obtenerValorEstudiante() {
        return document.getElementById("selectEstudiante")?.value
            || document.getElementById("idEstudiante")?.value || "";
    }
    function obtenerValorAsignatura() {
        return document.getElementById("selectAsignatura")?.value
            || document.getElementById("idAsignatura")?.value || "";
    }
    function obtenerValorDocente() {
        return document.getElementById("selectDocente")?.value
            || document.getElementById("idDocente")?.value || "";
    }

    // ─── Botón Registrar / Actualizar ─────────────────────────────────────────
    if (btnRegistrar) {
        btnRegistrar.addEventListener("click", () => {
            if (btnRegistrar.dataset.modo === "edicion") {
                actualizarCalificacion();
            } else {
                registrarCalificacion();
            }
        });
    }

    // ─── Registrar nueva calificación (POST) ─────────────────────────────────
    function registrarCalificacion() {
        const idEstudiante = obtenerValorEstudiante();
        const idAsignatura = obtenerValorAsignatura();
        const idDocente    = obtenerValorDocente();
        const calificacion = document.getElementById("calificacion")?.value;
        const periodo      = document.getElementById("periodo")?.value;

        if (!idEstudiante || !idAsignatura || !idDocente || !calificacion || !periodo) {
            mostrarAlerta("✗ Por favor, completa todos los campos", "error");
            return;
        }

        // ✅ Objeto completo con campos exactos del modelo Calificacion.cs
        const data = {
            Id: 0,
            IdEstudiante:     parseInt(idEstudiante),
            IdAsignatura:     parseInt(idAsignatura),
            IdDocente:        parseInt(idDocente),
            CalificacionNota: parseFloat(calificacion),
            Periodo:          parseInt(periodo),
            FechaRegistro:    new Date().toISOString(),
            NombreEstudiante: "",
            NombreAsignatura: "",
            NombreDocente:    ""
        };

        btnRegistrar.disabled = true;
        btnRegistrar.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Registrando...';

        fetch("https://localhost:44372/api/Calificacion", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        .then(response => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return response.json();
        })
        .then(result => {
            if (result) {
                mostrarAlerta("✓ Calificación registrada correctamente", "success");
                limpiarFormulario();
                document.getElementById("btnListar")?.click();
            } else {
                mostrarAlerta("✗ No se pudo registrar la calificación", "error");
            }
        })
        .catch(error => {
            console.error("Error POST:", error);
            mostrarAlerta(`✗ Error de conexión con la API (${error.message})`, "error");
        })
        .finally(() => {
            btnRegistrar.disabled = false;
            btnRegistrar.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Registrar';
        });
    }

    // ─── Actualizar calificación existente (PUT) ──────────────────────────────
    function actualizarCalificacion() {
        const id      = document.getElementById("idEdicion")?.value;
        const nota    = document.getElementById("calificacion")?.value;
        const periodo = document.getElementById("periodo")?.value;

        if (!id || !nota || !periodo) {
            mostrarAlerta("✗ Datos incompletos para actualizar", "error");
            return;
        }

        btnRegistrar.disabled = true;
        btnRegistrar.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Actualizando...';

        // ✅ CORREGIDO: URL sin /${id} — el controlador usa PUT api/Calificacion
        // ✅ CORREGIDO: Objeto completo requerido por [FromBody] Calificacion
        fetch("https://localhost:44372/api/Calificacion", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                Id:               parseInt(id),
                IdEstudiante:     0,
                IdAsignatura:     0,
                IdDocente:        0,
                CalificacionNota: parseFloat(nota),
                Periodo:          parseInt(periodo),
                FechaRegistro:    new Date().toISOString(),
                NombreEstudiante: "",
                NombreAsignatura: "",
                NombreDocente:    ""
            })
        })
        .then(response => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return response.json();
        })
        .then(() => {
            mostrarAlerta("✓ Calificación actualizada correctamente", "success");
            limpiarFormulario();
            salirModoEdicion();
            document.getElementById("btnListar")?.click();
        })
        .catch(error => {
            console.error("Error PUT:", error);
            mostrarAlerta(`✗ Error al actualizar (${error.message})`, "error");
        })
        .finally(() => {
            btnRegistrar.disabled = false;
            salirModoEdicion();
        });
    }

    // ─── Salir del modo edición ───────────────────────────────────────────────
    function salirModoEdicion() {
        if (btnRegistrar) {
            btnRegistrar.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Registrar';
            btnRegistrar.style.background = '';
            btnRegistrar.dataset.modo = 'registro';
        }
        const inputId = document.getElementById("idEdicion");
        if (inputId) inputId.value = '';
    }

    // ─── Limpiar formulario ───────────────────────────────────────────────────
    function limpiarFormulario() {
        ["selectEstudiante","selectAsignatura","selectDocente",
         "idEstudiante","idAsignatura","idDocente",
         "calificacion","periodo"].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = "";
        });
    }

    // ─── Mostrar alerta ───────────────────────────────────────────────────────
    function mostrarAlerta(mensaje, tipo) {
        if (!alerta) return;
        alerta.textContent = mensaje;
        alerta.className = `alert alert-${tipo} show`;
        setTimeout(() => alerta.classList.remove("show"), 4000);
    }

});