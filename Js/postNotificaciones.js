document.addEventListener("DOMContentLoaded", () => {
    const btnRegistrar = document.getElementById("btnRegistrar");
    const alerta = document.getElementById("alerta");

    btnRegistrar.addEventListener("click", () => {
        // Captura de valores
        const idUsuario = document.getElementById("idUsuario").value;
        const mensaje = document.getElementById("mensaje").value;
        const fecha = document.getElementById("fecha").value;
        const leida = document.getElementById("leida").value === "1";

        // Validación básica
        if (!idUsuario || !mensaje || !fecha) {
            mostrarAlerta("✗ Completa todos los campos obligatorios", "error");
            return;
        }

        const data = {
            IdUsuario: parseInt(idUsuario),
            Mensaje: mensaje,
            Fecha: fecha, // .NET lo parseará automáticamente si es YYYY-MM-DD
            Leida: leida
        };

        // Feedback visual en el botón
        btnRegistrar.disabled = true;
        btnRegistrar.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';

        fetch("https://localhost:44372/api/Notificacion", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        .then(response => {
            if (!response.ok) throw new Error("Error en la petición");
            return response.json();
        })
        .then(result => {
            mostrarAlerta("✓ Notificación enviada correctamente", "success");
            
            // Limpiar solo el mensaje para facilitar envíos múltiples si es necesario
            document.getElementById("mensaje").value = "";
        })
        .catch(error => {
            console.error("Error:", error);
            mostrarAlerta("✗ Error: Verifica el ID de usuario o la conexión", "error");
        })
        .finally(() => {
            btnRegistrar.disabled = false;
            btnRegistrar.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Registrar';
        });
    });

    function mostrarAlerta(msj, tipo) {
        alerta.textContent = msj;
        alerta.className = `alert alert-${tipo} show`;
        setTimeout(() => alerta.classList.remove("show"), 4000);
    }
});
