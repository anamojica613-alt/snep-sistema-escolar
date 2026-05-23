document.addEventListener("DOMContentLoaded", () => {
    const btnRegistrar = document.getElementById("btnRegistrar");
    const alerta = document.getElementById("alerta");

    btnRegistrar.addEventListener("click", () => {
        const idEstudiante = document.getElementById("idEstudiante").value;
        const fecha = document.getElementById("fecha").value;
        const justificada = document.getElementById("justificada").value === "1";

        // Validación básica
        if (!idEstudiante || !fecha) {
            mostrarAlerta("✗ Por favor, completa el ID del estudiante y la fecha", "error");
            return;
        }

        // Captura de motivo y archivo si está justificada
        let motivo = "";
        let subMotivo = "";
        let archivoBase64 = null;
        let archivoNombre = "";

        if (justificada) {
            motivo = document.getElementById("motivo") ? document.getElementById("motivo").value : "";
            subMotivo = document.getElementById("subMotivo") ? document.getElementById("subMotivo").value.trim() : "";

            if (!motivo) {
                mostrarAlerta("✗ Selecciona un motivo para la inasistencia justificada", "error");
                return;
            }

            // Procesar archivo si existe
            const archivoInput = document.getElementById("archivoSoporte");
            if (archivoInput && archivoInput.files.length > 0) {
                const archivo = archivoInput.files[0];
                archivoNombre = archivo.name;

                // Leer archivo como base64
                const reader = new FileReader();
                reader.onload = function(e) {
                    archivoBase64 = e.target.result;
                    enviarRegistro(idEstudiante, fecha, justificada, motivo, subMotivo, archivoBase64, archivoNombre);
                };
                reader.readAsDataURL(archivo);
                return; // Esperar a que cargue el archivo
            }
        }

        enviarRegistro(idEstudiante, fecha, justificada, motivo, subMotivo, archivoBase64, archivoNombre);
    });

    function enviarRegistro(idEstudiante, fecha, justificada, motivo, subMotivo, archivoBase64, archivoNombre) {
        const data = {
            IdEstudiante: parseInt(idEstudiante),
            Fecha: fecha,
            Justificada: justificada,
            Motivo: motivo,
            SubMotivo: subMotivo,
            ArchivoSoporte: archivoBase64,
            ArchivoNombre: archivoNombre
        };

        btnRegistrar.disabled = true;
        btnRegistrar.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Registrando...';

        fetch("https://localhost:44372/api/Inasistencia", {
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
                mostrarAlerta("✓ Inasistencia registrada correctamente", "success");
                document.getElementById("fecha").value = "";
                if (document.getElementById("motivo")) document.getElementById("motivo").value = "";
                if (document.getElementById("subMotivo")) document.getElementById("subMotivo").value = "";
                if (document.getElementById("archivoSoporte")) document.getElementById("archivoSoporte").value = "";
                if (document.getElementById("previstaImagen")) document.getElementById("previstaImagen").style.display = "none";
                if (document.getElementById("seccionMotivo")) document.getElementById("seccionMotivo").style.display = "none";
                if (document.getElementById("seccionSubMotivo")) document.getElementById("seccionSubMotivo").style.display = "none";
                document.getElementById("justificada").value = "0";
            } else {
                throw new Error("La API no pudo procesar el registro");
            }
        })
        .catch(error => {
            console.error("Error:", error);
            mostrarAlerta("✗ Error: Verifica que los IDs existan en el sistema", "error");
        })
        .finally(() => {
            btnRegistrar.disabled = false;
            btnRegistrar.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Registrar';
        });
    }

    function mostrarAlerta(mensaje, tipo) {
        alerta.textContent = mensaje;
        alerta.className = `alert alert-${tipo} show`;
        setTimeout(() => alerta.classList.remove("show"), 4000);
    }
});