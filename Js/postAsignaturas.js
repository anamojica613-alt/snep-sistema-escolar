document.addEventListener("DOMContentLoaded", () => {
    const btnRegistrar = document.getElementById("btnRegistrar");
    const alerta = document.getElementById("alerta");
    const inputNombre = document.getElementById("nombre");

    btnRegistrar.addEventListener("click", () => {
        // .trim() elimina espacios accidentales al inicio o final
        const nombreAsignatura = inputNombre.value.trim();

        // Validación: No permitir nombres vacíos
        if (!nombreAsignatura) {
            mostrarAlerta("✗ El nombre de la asignatura es obligatorio", "error");
            return;
        }

        const data = {
            Nombre: nombreAsignatura
        };

        // Feedback visual: deshabilitar para evitar múltiples clics
        btnRegistrar.disabled = true;
        btnRegistrar.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Guardando...';

        fetch("https://localhost:44372/api/Asignatura", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        .then(response => {
            // Verificar si el servidor respondió con error (ej. 400 o 500)
            if (!response.ok) throw new Error("Error en la respuesta del servidor");
            return response.json();
        })
        .then(result => {
            if (result) {
                mostrarAlerta("✓ Asignatura registrada correctamente", "success");
                inputNombre.value = ""; // Limpiar campo tras éxito
                
                // Opcional: Si tienes una función para refrescar la lista, llámala aquí
                // if (typeof listarAsignaturas === "function") listarAsignaturas();
            } else {
                throw new Error("La API devolvió un resultado negativo");
            }
        })
        .catch(error => {
            console.error("Error:", error);
            mostrarAlerta("✗ Error de conexión o nombre duplicado", "error");
        })
        .finally(() => {
            // Restaurar botón
            btnRegistrar.disabled = false;
            btnRegistrar.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Registrar';
        });
    });

    function mostrarAlerta(mensaje, tipo) {
        alerta.textContent = mensaje;
        alerta.className = `alert alert-${tipo} show`;
        setTimeout(() => alerta.classList.remove("show"), 4000);
    }
});
