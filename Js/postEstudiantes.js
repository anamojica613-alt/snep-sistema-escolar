document.addEventListener("DOMContentLoaded", () => {
    const btnRegistrar = document.getElementById("btnRegistrar");
    const alerta = document.getElementById("alerta");

    btnRegistrar.addEventListener("click", () => {
        // Captura de valores
        const nombre = document.getElementById("nombre").value.trim();
        const grado = document.getElementById("grado").value.trim();
        const idPadreVal = document.getElementById("idPadre").value;
        const idInstVal = document.getElementById("idInstitucion").value;

        // Validación: No permitir campos vacíos
        if (!nombre || !grado || !idPadreVal || !idInstVal) {
            mostrarAlerta("✗ Todos los campos son obligatorios", "error");
            return;
        }

        const data = {
            Nombre: nombre,
            Grado: grado,
            IdPadre: parseInt(idPadreVal),
            IdInstitucion: parseInt(idInstVal)
        };

        // Feedback visual en el botón
        btnRegistrar.disabled = true;
        btnRegistrar.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Registrando...';

        fetch("https://localhost:44372/api/Estudiante", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        .then(response => {
            if (!response.ok) throw new Error("Error en el servidor");
            return response.json();
        })
        .then(result => {
            if (result) {
                mostrarAlerta("✓ Estudiante registrado correctamente", "success");
                
                // Limpiar campos tras el éxito
                document.getElementById("nombre").value = "";
                document.getElementById("grado").value = "";
                document.getElementById("idPadre").value = "";
                document.getElementById("idInstitucion").value = "";
            } else {
                throw new Error("Respuesta negativa de la API");
            }
        })
        .catch(error => {
            console.error("Error:", error);
            mostrarAlerta("✗ Error: Verifica que los IDs existan y la conexión", "error");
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
